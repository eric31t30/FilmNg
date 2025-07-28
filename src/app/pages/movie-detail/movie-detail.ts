import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';

import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';


@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RuntimeFormatPipe],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.scss'
})
export class MovieDetail implements OnInit{

  route = inject(ActivatedRoute)
  tmdb = inject(TmdbService)

  movieId!: string;
  movie = signal<any | null>(null);

  ngOnInit(): void {
    this.movieId = this.route.snapshot.paramMap.get('id')!;
    
    this.tmdb.getMoviesDetails(parseInt(this.movieId), 'videos').subscribe((data) => {
      this.movie.set(data);
      console.log(this.movie());
      
    });
    
  }
}
