import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';
import { ViewportScroller } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MovieDetailPlaceholder } from '../../shared/movie-detail-placeholder/movie-detail-placeholder';

import { MovieList } from '../../components/movie-list/movie-list';
import { Placeholder } from '../../shared/placeholder/placeholder';

import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';
import { YouTubePlayer } from '@angular/youtube-player';
import { MatIcon } from '@angular/material/icon';
import { forkJoin } from 'rxjs';


@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, MovieList, Placeholder, RuntimeFormatPipe, YouTubePlayer, MatIcon, RouterModule, MovieDetailPlaceholder],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MovieDetail implements OnInit{

  route = inject(ActivatedRoute)
  tmdb = inject(TmdbService)
  scroller = inject(ViewportScroller);

  movie = signal<any | null>(null);
  movieTrailer = signal<any | null>(null);
  movieCast = signal<any | null>(null);
  actorCharacter: any;
  movieDirector = signal<any | null>(null);
  movieWriter = signal<any | null>(null);
  similarMovies = signal<any | null>(null);
  recommendedMovies = signal<any | null>(null);

  originalLanguage = signal<string | any>('');
  watchProviders = signal<any | null>(null);

  tabOptions: string[] = [];
  tabType: string = '';

  loading = signal(true)

  stars = signal<any | null>(null)

  requiredFields: string[] = ['title', 'release_date', 'runtime', 'genres', 'vote_average', 'poster_path'];

  isHovered = false;

  loadMovie(id: number): void {

    this.loading.set(true);

    forkJoin({
      details: this.tmdb.getMediaDetails('movie', id, 'videos,credits'),
      providers: this.tmdb.getWatchProviders('movie', id),
      similar: this.tmdb.getMediaByRelationType('movie', id, "similar", 1, this.requiredFields),
      recommendations: this.tmdb.getMediaByRelationType('movie', id, "recommendations", 1, this.requiredFields)
    }).subscribe(({ details, providers, similar, recommendations }) => {


      // Details

      this.movie.set(details);
      console.log(details);
      

      // Trailer
      let trailer = details.videos.results.filter((video: any) => 
        video.site === 'YouTube' &&
        video.type === 'Trailer' &&
        video.official === true
      ).slice(0, 2);
      
      if (!trailer) {
        trailer = details.videos.results.find((video: any) =>
          video.site === 'YouTube' && video.type === 'Trailer'
        );
      }

      const uniqueByPrefix = trailer.reduce((acc: any[], curr: any) => {
        const prefix = curr.id.substring(0, 6);
        if (!acc.some(t => t.id.substring(0, 6) === prefix)) {
          acc.push(curr);
        }
        return acc;
      }, []);

      this.movieTrailer.set(uniqueByPrefix);
      
      // Cast
      console.log(details.credits.cast);
      const cast = details.credits.cast  
        .filter((c: any) => c.known_for_department === 'Acting' && c.profile_path && c.character)
        .sort((a: any, b: any) => a.order - b.order)
        .slice(0, 30)
        .map((c: any)=>({
          ...c,
          mainCharacter: c.character.split('/')[0].trim(),
          allCharacters: c.character.split('/').length
        }))
      this.movieCast.set(cast);
      
    
      // Crew
      const director = details.credits.crew.find((p: any) => p.job === 'Director');
      const writer = details.credits.crew.find((p: any) => p.job === 'Writer');
      this.movieDirector.set(director);
      this.movieWriter.set(writer);

      // Idioma original
      const displayNames = new Intl.DisplayNames(['es'], { type: 'language' });
      const code = details.original_language ?? 'en';
      this.originalLanguage.set(displayNames.of(code) ?? code);

      // Providers

      const region = Intl.DateTimeFormat().resolvedOptions().locale.split('-')[1]?.toUpperCase();
      const country = providers.results[region] ? region : 'US';
      const result = providers.results[country];

      const providersMap: Record<string, any> = {};
      if (result?.flatrate) providersMap['flatrate'] = result.flatrate;
      if (result?.rent) providersMap['rent'] = result.rent;
      if (result?.buy) providersMap['buy'] = result.buy;

      this.watchProviders.set(providersMap);
      this.tabOptions = Object.keys(providersMap);
      this.tabType = this.tabOptions[0];

      // Related movies
      this.similarMovies.set(similar);
      this.recommendedMovies.set(recommendations);
    
      this.loading.set(false);

      this.scroller.scrollToPosition([0, 0]);

  
      const starsArr = Array.from({ length: Math.round(this.movie().vote_average / 2) });
      this.stars.set(starsArr)
      console.log(starsArr);
      
    });
  }


  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      const movie = data['movieData'];
      
      if (movie) {
        this.loadMovie(movie.id);
      }
    });
  }

  hasValidWatchProviders(): boolean {
    const providers = this.watchProviders();
    if (!providers) return false;

    return Object.values(providers).some((arr) => Array.isArray(arr) && arr.length > 0);
  }

  hasItems<T>(arr: T[] | undefined | null): boolean {
    return Array.isArray(arr) && arr.length > 0;
  }

  handleImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'no-image.svg';
  }

}