import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';

import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';
import { YouTubePlayer } from '@angular/youtube-player';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RuntimeFormatPipe, YouTubePlayer, MatIcon],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MovieDetail implements OnInit{

  route = inject(ActivatedRoute)
  tmdb = inject(TmdbService)

  movieId!: string;
  movie = signal<any | null>(null);
  movieTrailer = signal<any | null>(null);
  movieCast = signal<any | null>(null);
  movieDirector = signal<any | null>(null);
  movieWriter = signal<any | null>(null);

  originalLanguage = signal<string | any>('');
  watchProviders = signal<any | null>(null);

  
  tabOptions: string[] = [];
  tabType: string = '';

  ngOnInit(): void {
    this.movieId = this.route.snapshot.paramMap.get('id')!;
    
    this.tmdb.getMoviesDetails(parseInt(this.movieId), 'videos,credits').subscribe((data) => {
      
      this.movie.set(data);
      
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

      if (trailer) {
        this.movieTrailer.set(trailer.key);
      }else{
        this.movieTrailer.set(null);
      }

      let cast = data.credits.cast
        .filter((cast: any) => cast.known_for_department === 'Acting' && cast.profile_path && cast.character)
        .sort((a: any, b: any) => a.order - b.order)
        .slice(0, 10);

      this.movieCast.set(cast);

      
      let director = data.credits.crew.find((person: any) => person.job === 'Director');
      let writer = data.credits.crew.find((person: any) => person.job === 'Writer');

      this.movieDirector.set(director);
      this.movieWriter.set(writer);

      let displayNames = new Intl.DisplayNames(['en'], { type: 'language' });
      const code = data.original_language ?? 'en';
      this.originalLanguage.set(displayNames.of(code) ?? code);

      console.log(this.movieDirector());
      console.log(this.movieCast());
      console.log(this.movieTrailer());
      console.log(this.movie());
      console.log(this.originalLanguage());
    });

    this.tmdb.getWatchMovies(parseInt(this.movieId)).subscribe((data) => {
      const region = Intl.DateTimeFormat().resolvedOptions().locale.split('-')[1]?.toUpperCase();
      const country = data.results[region] ? region : 'US';
      const result = data.results[country];

      const providers: Record<string, any> = {};

      if (result?.flatrate) {
        providers['flatrate'] = result.flatrate;
      }
      if (result?.rent) {
        providers['rent'] = result.rent;
      }
      if (result?.buy) {
        providers['buy'] = result.buy;
      }

      this.watchProviders.set(providers);

      this.tabOptions = Object.keys(this.watchProviders());
      
      this.tabType = Object.keys(providers)[0];
      
      console.log(this.watchProviders());
      console.log(country);
    });
  }

  handleImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'no-image.svg';
  }
}