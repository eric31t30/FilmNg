import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';

import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';
import { YouTubePlayer } from '@angular/youtube-player';


@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RuntimeFormatPipe, YouTubePlayer],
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

  ngOnInit(): void {
    this.movieId = this.route.snapshot.paramMap.get('id')!;
    
    this.tmdb.getMoviesDetails(parseInt(this.movieId), 'videos').subscribe((data) => {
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

      console.log(this.movieTrailer());
      
      console.log(this.movie());
    });
    
  }
}