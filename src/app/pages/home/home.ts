import { Component, OnInit, signal } from '@angular/core';
import { Banner } from '../../components/banner/banner';
import { inject } from '@angular/core';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';

import { MediaList } from '../../components/media-list/media-list';
import { MovieShowcase } from '../../components/movie-showcase/movie-showcase';
import { TopList } from '../../components/top-list/top-list';
import { Recommendations } from '../../components/recommendations/recommendations';
import { forkJoin } from 'rxjs';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Banner, MediaList, MovieShowcase, TopList, Recommendations],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit{

  tmdb = inject(TmdbService)

  loading = signal(true);

  moviesDataBanner = signal<any[]>([]);
  pass = signal<boolean>(false);

  popularMovies = signal<any[]>([]);
  upcomingMovies = signal<any[]>([]);
  thisWeek = signal<any[]>([]);

  popularTv = signal<any[]>([]);
  
  ngOnInit(): void {
    
    function shuffleArray(array: any[]) {
      for (let i = array.length - 1; i > 0; i--) {
      
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    }
    
    forkJoin({
      banner: this.tmdb.getMediaList('movie', 'popular', undefined, ['backdrop_path']),
      popular: this.tmdb.getMediaList('movie', 'popular', undefined, ['title', 'poster_path']),
      upcoming: this.tmdb.getMediaList('movie', 'upcoming', undefined, ['title', 'poster_path']),
      thisWeek: this.tmdb.getMediaList('movie', 'week', undefined, ['title', 'poster_path'], true),
      popularTv: this.tmdb.getMediaList('tv', 'popular', undefined, ['name', 'poster_path']),

    }).subscribe({
      next: ({ banner, popular, upcoming, thisWeek, popularTv }) => {

        const bannerMovies = banner.filter((m: any) => m.backdrop_path);
        shuffleArray(bannerMovies);
        this.moviesDataBanner.set(bannerMovies);
        if (this.moviesDataBanner().length > 0) this.pass.set(true);

        const popularBackdrop = popular.filter((m: any) => m.backdrop_path);
        this.popularMovies.set(popularBackdrop);
        
        this.upcomingMovies.set(upcoming);
        this.thisWeek.set(thisWeek);
        this.popularTv.set(popularTv);
        console.log(this.popularTv());
        

        this.loading.set(false)
      },
      error: (err) => {
        console.error('Error cargando películas:', err);
        this.loading.set(false);  
      }
    });
  
  }

  getRange(n: number) {
    return Array.from({ length: n });
  }
}
