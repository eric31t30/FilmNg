import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';
import { forkJoin, map } from 'rxjs';

interface PersonData {
  person: any;
  topMedia: any[];
  movies: any;
}

export const actorSearchResolver: ResolveFn<PersonData> = (route, state) => {

  const tmdb = inject(TmdbService)

  const id = Number(route.paramMap.get('id'));
          
  return forkJoin({
    person: tmdb.getPersonDetails(id),
    social: tmdb.getPersonSocialMedia(id),
    topMovies: tmdb.getPersonTopCredits('movie', id, 20),
    movies: tmdb.getPersonCredits(id, 'movie'),
    series: tmdb.getPersonCredits(id, 'tv'),
  }).pipe(
    map(res=>{

      const isActor = res.person.known_for_department === 'Acting' ? true : false;
      const type = isActor ? 'cast' : 'crew';
      
      const sortedTopMovies = res.topMovies[type]
        .filter((m:any) => m.release_date && m.status == "Released");

      console.log(res.topMovies);
        
      const sortedAllMovies = res.movies[type]
        .filter((m:any) => 
          m.poster_path && 
          m.release_date &&
          new Date(m.release_date) <= new Date()
        )
        .map((m:any) => ({ ...m, media_type: 'movie' }))
        .sort( (a: any, b: any) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime());

      const sortedAllSeries = res.series[type]
        .filter((m:any) => m.first_air_date)
        .map((s:any) => ({ ...s, media_type: 'tv' }))
        .sort( (a: any, b: any) => new Date(b.first_air_date).getTime() - new Date(a.first_air_date).getTime());

        console.log(sortedAllSeries);

      return {
        person: res.person,
        social: res.social,
        topMedia: [...sortedTopMovies],
        movies: sortedAllMovies,
        series: sortedAllSeries,
        multi : [...sortedAllMovies, ...sortedAllSeries],
        isActor: isActor
      }   
    })
  )
};


// const sortedTopSeries = res.topSeries
//   .filter((s:any) => s.first_air_date);