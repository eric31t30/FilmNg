import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';
import { forkJoin, map } from 'rxjs';

interface PersonData {
  actor: any;
  topMedia: any[];
  movies: any;
}

export const actorSearchResolver: ResolveFn<PersonData> = (route, state) => {

  const tmdb = inject(TmdbService)

  const id = Number(route.paramMap.get('id'));
          
  return forkJoin({
    actor: tmdb.getPersonDetails(id),
    social: tmdb.getPersonSocialMedia(id),
    topMovies: tmdb.getPersonTopCredits('movie', id, 20),
    topSeries: tmdb.getPersonTopCredits('tv', id, 20),
    movies: tmdb.getPersonCredits(id),
    series: tmdb.getPersonCredits(id, 'tv'),
  }).pipe(
    map(res=>{
      const sortedTopMovies = res.topMovies
        .filter((m:any) => m.release_date && m.status == "Released");
      const sortedTopSeries = res.topSeries
        .filter((s:any) => s.first_air_date);
        
      const sortedAllMovies = res.movies
        .filter((m:any) => 
          m.poster_path && 
          m.release_date &&
          new Date(m.release_date) <= new Date()
        )
        .map((m:any) => ({ ...m, media_type: 'movie' }))
        .sort( (a: any, b: any) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime());

      const sortedAllSeries = res.series
        .filter((m:any) => m.first_air_date)
        .map((s:any) => ({ ...s, media_type: 'tv' }))
        .sort( (a: any, b: any) => new Date(b.first_air_date).getTime() - new Date(a.first_air_date).getTime());

      return {
        actor: res.actor,
        social: res.social,
        topMedia: [...sortedTopMovies],
        movies: sortedAllMovies,
        series: sortedAllSeries,
        multi : [...sortedAllMovies, ...sortedAllSeries]
      }   
    })
  )
};
