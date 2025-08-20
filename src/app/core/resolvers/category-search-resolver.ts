import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';
import { catchError, map, of } from 'rxjs';

export const categorySearchResolver: ResolveFn<boolean> = (route, state) => {

  const tmdb = inject(TmdbService)

  const page = Number(route.queryParamMap.get('page')) || 1;
  const categoria = route.paramMap.get('categoria') || 'popular';

  return tmdb.getMoviesBasicDetails(categoria, page).pipe(
    map(res => ({
      ...res,
      total_pages: Math.min(res.total_pages, 100)
    })),
  );
};
