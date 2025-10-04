import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { catchError, of } from 'rxjs';
import { inject } from '@angular/core';

interface SearchResult {
  results: any[];
  total_pages: number;
  total_results: number;
}

export const searchResultResolver: ResolveFn<SearchResult> = (route, state) => {

  const tmdb = inject(TmdbService)

  const mediaType = route.paramMap.get('mediaType') as 'movie' | 'tv';
  const search = route.queryParamMap.get('q') || '';
  const page = Number(route.paramMap.get('page')) || 1;
  

  if (!search.trim()) {
    return of({ results: [], total_pages: 0, total_results: 0 });
  }

  return tmdb.getMediaBySearch(mediaType, search, page).pipe(
    catchError((err) => {
      console.error('[Resolver] Error:', err);
      return of({ results: [], total_pages: 0, total_results: 0 });
    })
  );
};
