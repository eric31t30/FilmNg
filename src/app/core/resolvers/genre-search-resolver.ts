import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { catchError, map, of } from 'rxjs';
import { inject } from '@angular/core';

interface GenreData{
  results: any[],
  total_pages: number,
  page: number
}

export const genreSearchResolver: ResolveFn<GenreData> = (route, state) => {

  const tmdb = inject(TmdbService)

  const genreId = route.paramMap.get('genreId')|| '';
  const genreGroup = genreId.split(',').map(id => Number(id));
  const page = Number(route.queryParamMap.get('page')) || 1;
  
  if (!genreId) {
    return of({ results: [], total_pages: 0, page: 1 });
  }
  return tmdb.getMediaByGenre('movie', genreGroup , page).pipe(
    map(res => ({
      ...res,
      total_pages: Math.min(res.total_pages, 100)
    })),
    catchError(err => {
      console.error('[Resolver] Error en getMediaByGenre:', err);
      return of({ results: [], total_pages: 0, page: 1 });
    })
  );
};
