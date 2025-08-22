import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';
import { map } from 'rxjs';

export const categorySearchResolver: ResolveFn<boolean> = (route, state) => {

  const tmdb = inject(TmdbService)

  const page = Number(route.queryParamMap.get('page')) || 1;
  const category = route.paramMap.get('category') || 'popular';

  return tmdb.getMoviesBasicDetails(category, page).pipe(
    map(res => ({
      ...res,
      total_pages: Math.min(res.total_pages, 100)
    })),
  );
};
