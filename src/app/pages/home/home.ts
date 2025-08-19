import { Component, OnInit, signal } from '@angular/core';
import { Banner } from '../../components/banner/banner';
import { inject } from '@angular/core';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';

import { MovieList } from '../../components/movie-list/movie-list';
import { MovieShowcase } from '../../components/movie-showcase/movie-showcase';
import { TopList } from '../../components/top-list/top-list';
import { Recommendations } from '../../components/recommendations/recommendations';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Banner, MovieList, MovieShowcase, TopList, Recommendations],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit{

  moviesDataBanner = signal<any[]>([]);
  pass = signal<boolean>(false);

  popularMovies = signal<any[]>([]);
  upcomingMovies = signal<any[]>([]);
  thisWeek = signal<any[]>([]);
  
  tmdb = inject(TmdbService)
  

  ngOnInit(): void {
    
    function shuffleArray(array: any[]) {
      for (let i = array.length - 1; i > 0; i--) {
      
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    }
     
    this.tmdb.getMoviesList('popular', undefined,['backdrop_path']).subscribe((data:any) => {

      console.log(data);
      
      const movies = data.filter((m: any) => m.backdrop_path);

      shuffleArray(movies);

      this.moviesDataBanner.set(movies);
      if (this.moviesDataBanner().length > 0) {
        this.pass.set(true);
      }
      
      console.log('Detalles completos:', data);
      console.log(data.map((m: any) => m.title));
    });

    this.tmdb.getMoviesList('popular', undefined, ['title', 'poster_path']).subscribe((data:any) => {
      this.popularMovies.set(data);
      console.log('Detalles completos:', data);
    });

    this.tmdb.getMoviesList('upcoming', undefined, ['title', 'poster_path']).subscribe((data:any) => {
      this.upcomingMovies.set(data);
    });
    
    this.tmdb.getMoviesList('week', undefined, ['title', 'poster_path'], true).subscribe((data:any) => {
      this.thisWeek.set(data);
      console.log('Detalles completos:', data);
    });
  }
}
