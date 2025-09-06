import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';
import { forkJoin, map } from 'rxjs';

interface PersonData {
  actor: any;
  movies: any[];
  cast: any;
}

export const actorSearchResolver: ResolveFn<PersonData> = (route, state) => {

  const tmdb = inject(TmdbService)

  const id = Number(route.paramMap.get('id'));
          
  return forkJoin({
    actor: tmdb.getPersonDetails(id),
    social: tmdb.getPersonSocialMedia(id),
    movies: tmdb.getPersonTopCredits('movie', id, 10),
    cast: tmdb.getPersonCredits(id)
  }).pipe(
    map(res=>{
      const sortedMovies = res.movies
        .filter((m:any) => m.release_date && m.status == "Released");

      const sortedAllMovies = res.cast
        .filter((m:any) => 
          m.poster_path && 
          m.release_date &&
          new Date(m.release_date) <= new Date()
        )
        .sort( (a: any, b: any) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime());

        return {
          actor: res.actor,
          social: res.social,
          movies: sortedMovies,
          cast: sortedAllMovies
        }
    })
  )
};
