import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { TmdbService } from './services/tmdb';

@Injectable({ providedIn: 'root' })
export class SearchResultsResolver implements Resolve<any> {
  constructor(private tmdb: TmdbService) {}

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    const page = Number(route.paramMap.get('page')) || 1;
    const search = route.queryParamMap.get('q') || '';

    console.log('[Resolver] page:', page, 'search:', search);

    if (!search.trim()) {
      return of({ results: [], total_pages: 0, total_results: 0 });
    }

    return this.tmdb.getMoviesBySearch(search, page).pipe(
      catchError((err) => {
        console.error('[Resolver] Error:', err);
        return of({ results: [], total_pages: 0, total_results: 0 });
      })
    );
  }
}
