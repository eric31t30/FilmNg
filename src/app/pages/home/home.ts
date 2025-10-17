import { Component, OnInit, signal } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { inject } from '@angular/core';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';

import { MediaList } from '../../components/media-list/media-list';
import { MovieShowcase } from '../../components/movie-showcase/movie-showcase';
import { TopList } from '../../components/top-list/top-list';
import { Recommendations } from '../../components/recommendations/recommendations';
import { RootSkeleton } from '../../shared/root-skeleton/root-skeleton';

import { forkJoin } from 'rxjs';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Hero, MediaList, MovieShowcase, TopList, Recommendations, RootSkeleton, TranslateModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit{

  tmdb = inject(TmdbService)

  loading = signal(true);

  moviesDataHero = signal<any[]>([]);
  pass = signal<boolean>(false);

  popularMovies = signal<any[]>([]);
  upcomingMovies = signal<any[]>([]);
  thisWeek = signal<any[]>([]);

  popularTv = signal<any[]>([]);
  
  ngOnInit(): void {
  
    forkJoin({
      hero: this.tmdb.getHeroMovies(),
      popular: this.tmdb.getMediaList('movie', 'popular', undefined, ['title', 'poster_path']),
      upcoming: this.tmdb.getMediaList('movie', 'upcoming', undefined, ['title', 'poster_path']),
      thisWeek: this.tmdb.getMediaList('movie', 'week', undefined, ['title', 'poster_path'], true),
      popularTv: this.tmdb.getMediaList('tv', 'popular', undefined, ['name', 'poster_path']),
    }).subscribe({
      next: ({ hero, popular, upcoming, thisWeek, popularTv }) => {

        this.moviesDataHero.set(hero);
        
        if (this.moviesDataHero().length > 0) this.pass.set(true);
      
        this.popularMovies.set(popular.filter((m: any) => m.backdrop_path));
        this.upcomingMovies.set(upcoming);
        this.thisWeek.set(thisWeek);
        this.popularTv.set(popularTv);
      
        this.loading.set(false);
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
