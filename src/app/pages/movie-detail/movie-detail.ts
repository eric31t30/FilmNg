import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';
import { ViewportScroller } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MovieList } from '../../components/movie-list/movie-list';
import { Placeholder } from '../../shared/placeholder/placeholder';

import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';
import { YouTubePlayer } from '@angular/youtube-player';
import { MatIcon } from '@angular/material/icon';


@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, MovieList, Placeholder, RuntimeFormatPipe, YouTubePlayer, MatIcon, RouterModule],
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
  movieDirector = signal<any | null>(null);
  movieWriter = signal<any | null>(null);
  similarMovies = signal<any | null>(null);
  recommendedMovies = signal<any | null>(null);

  originalLanguage = signal<string | any>('');
  watchProviders = signal<any | null>(null);

  tabOptions: string[] = [];
  tabType: string = '';

  requiredFields: string[] = ['title', 'release_date', 'runtime', 'genres', 'vote_average', 'poster_path'];

  loadMovie(id: number): void {

    this.tmdb.getMoviesDetails(id, 'videos,credits').subscribe((data) => {
      this.movie.set(data);
      console.log(this.movie());
      

      let trailer = data.videos.results.find((video: any) => 
        video.site === 'YouTube' &&
        video.type === 'Trailer' &&
        video.official === true
      );

      if (!trailer) {
        trailer = data.videos.results.find((video: any) =>
          video.site === 'YouTube' && video.type === 'Trailer'
        );
      }

      this.movieTrailer.set(trailer ? trailer.key : null);

      const cast = data.credits.cast
        .filter((cast: any) => cast.known_for_department === 'Acting' && cast.profile_path && cast.character)
        .sort((a: any, b: any) => a.order - b.order)
        .slice(0, 10);

      this.movieCast.set(cast);
      console.log(this.movieCast());
      

      const director = data.credits.crew.find((p: any) => p.job === 'Director');
      const writer = data.credits.crew.find((p: any) => p.job === 'Writer');

      this.movieDirector.set(director);
      this.movieWriter.set(writer);

      const displayNames = new Intl.DisplayNames(['es'], { type: 'language' });
      const code = data.original_language ?? 'en';
      this.originalLanguage.set(displayNames.of(code) ?? code);

      console.log(this.movie());
    });

    this.tmdb.getWatchMovies(id).subscribe((data) => {      
      const region = Intl.DateTimeFormat().resolvedOptions().locale.split('-')[1]?.toUpperCase();
      const country = data.results[region] ? region : 'US';
      const result = data.results[country];

      const providers: Record<string, any> = {};

      if (result?.flatrate) providers['flatrate'] = result.flatrate;
      if (result?.rent) providers['rent'] = result.rent;
      if (result?.buy) providers['buy'] = result.buy;

      this.watchProviders.set(providers);
      this.tabOptions = Object.keys(providers);
      this.tabType = this.tabOptions[0];
      console.log(this.watchProviders());
    });

    this.tmdb.getMoviesByRelationType(id, "similar", 1, this.requiredFields).subscribe((data) => {
      this.similarMovies.set(data);
      console.log(data);
    });

    this.tmdb.getMoviesByRelationType(id, "recommendations", 1, this.requiredFields).subscribe((data) => {
      this.recommendedMovies.set(data);
      console.log(data);
    });


    this.scroller.scrollToPosition([0, 0]);
  }


  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      const movie = data['movieData'];
      console.log(data);
      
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