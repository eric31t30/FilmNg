import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { catchError, map, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GenreSearch implements Resolve<any> {
  constructor(private tmdb: TmdbService) {}

  resolve(route: ActivatedRouteSnapshot) {
    const genreId = route.paramMap.get('genreId')|| '';
    const genreGroup = genreId.split(',').map(id => Number(id));
    const page = Number(route.queryParamMap.get('page')) || 1;

    if (!genreId) {
      return of({ results: [], total_pages: 0, page: 1 });
    }

    return this.tmdb.getgenre(genreGroup , page).pipe(
      map(res => ({
        ...res,
        total_pages: Math.min(res.total_pages, 500)
      })),
      catchError(err => {
        console.error('[Resolver] Error en getgenre:', err);
        return of({ results: [], total_pages: 0, page: 1 });
      })
    );
  }
}