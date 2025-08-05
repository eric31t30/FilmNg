import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { TmdbService } from './services/tmdb';

@Injectable({ providedIn: 'root' })
export class MovieResolver implements Resolve<any> {
  constructor(private tmdb: TmdbService) {}

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    const id = route.paramMap.get('id');
    return this.tmdb.getMoviesDetails(+id!, 'videos,credits');
  }
}