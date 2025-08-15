import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { switchMap, map } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GenreSearch implements Resolve<any> {
  constructor(private tmdb: TmdbService) {}

   resolve(route: ActivatedRouteSnapshot) {
    const genreName = (route.paramMap.get('genre') || '').toLowerCase();
    const page = Number(route.queryParamMap.get('page')) || 1;

    return this.tmdb.getgenresList().pipe(
      map(data => {
        console.log(data);
        
        const genre = data.genres.find((g: any) =>
            g.name.toLowerCase() === genreName,
        );      
        if (!genre) return throwError(() => 'Género no encontrado');
        return genre.id;
      }),
      switchMap(genreId => this.tmdb.getgenre(genreId, page))
    );
  }
}