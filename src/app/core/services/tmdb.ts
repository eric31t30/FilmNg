import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, switchMap, map, of  } from 'rxjs';

import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {

  private apiKey = '9a2ec51d8789bbd08b84f8e0d29ed4d0'
  private baseUrl = 'https://api.themoviedb.org/3';

  constructor(private http: HttpClient) {}

  getMoviesList(
    list: string, 
    page: number = 1,  
    requiredFields: string[] = [],
    useTrending: boolean = false
  ) {
    const trending = useTrending ? `/trending` : ``;
    const url = `${this.baseUrl}${trending}/movie/${list}?api_key=${this.apiKey}&language=es-ES&page=${page}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
      console.warn(`❌ Error en getMoviesList(${list}):`, err);
      return of({ results: [] });
      }),
      map((data) => data.results),
      switchMap((movies) => {
        const requests = movies.map((movie: any) =>
          this.getMoviesDetails(movie.id)
        );
        return forkJoin(requests);
      }),
      map((detailedMovies: any) => {
        if (requiredFields.length === 0) return detailedMovies;
        return detailedMovies.filter((movie: any) =>
          requiredFields.every((field) => movie[field] !== undefined && movie[field] !== null)
        );
      })
    );
  }

  //para usar el trending el usetrending deber ser true y list deber ser week o day 

  getMoviesDetails(id: number, appendToResponse?: string) {
    let url = `${this.baseUrl}/movie/${id}?api_key=${this.apiKey}&language=es-ES`;
    
    if (appendToResponse) {
      url += `&append_to_response=${appendToResponse}`;
    }
    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getMoviesDetails(${id}):`, err);
        return of({});
      })
    );
  }

  getMoviesBasicDetails(
    list: string, 
    page: number = 1,  
    requiredFields: string[] = [],
    useTrending: boolean = false
  ) {
    const trending = useTrending ? `/trending` : ``;
    const url = `${this.baseUrl}${trending}/movie/${list}?api_key=${this.apiKey}&language=es-ES&page=${page}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getMoviesList(${list}):`, err);
        return of({ results: [] });
      }),
      map((detailedMovies: any) => {
        if (requiredFields.length === 0) return detailedMovies;
        return detailedMovies.filter((movie: any) =>
          requiredFields.every((field) => movie[field] !== undefined && movie[field] !== null)
        );
      })
    );
  }

  getWatchMovies(id: number) {
    let url = `https://api.themoviedb.org/3/movie/${id}/watch/providers?api_key=${this.apiKey}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getWatchMovies(${id}):`, err);
        return of({ results: {} });
      })
    );
  }

  getMoviesByRelationType(
    id: number,
    type: "similar" | "recommendations",
    page: number = 1,
    requiredFields: (string | number)[] = []
  ) {
    const url = `https://api.themoviedb.org/3/movie/${id}/${type}?api_key=${this.apiKey}&language=es-ES&page=${page}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error obteniendo ${type} para id ${id}:`, err);
        return of({ results: [] });
      }),
      map((data) => data.results),
      switchMap((movies) => {
        if (!movies.length) {
          return of([]);
        }

        const requests = movies.map((movie: any) =>
          this.getMoviesDetails(movie.id)
        );
        return forkJoin(requests);
      }),
      map((detailedMovies: any) => {
        if (requiredFields.length === 0) return detailedMovies;
        return detailedMovies.filter((movie: any) =>
          requiredFields.every(
            (field) => movie[field] !== undefined && movie[field] !== null
          )
        );
      })
    );
  }

  getMoviesBySearch(search: string, page: number = 1) {
    const url = `${this.baseUrl}/search/movie?api_key=${this.apiKey}&language=es-ES&query=${encodeURIComponent(search)}&page=${page}`;
    
    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getMoviesBySearch:`, err);
        return of({ results: [], total_pages: 0, total_results: 0 });
      }),
      map((data) => ({
        results: data.results,
        total_pages: data.total_pages,
        total_results: data.total_results
      }))
    );
  }

  getgenresList(){
    const url = `${this.baseUrl}/genre/movie/list?api_key=${this.apiKey}&language=es-ES`;
    return this.http.get<any>(url).pipe(
      catchError(err => {
        console.warn('❌ Error en getgenresList:', err);
        return of({genres: []})
      })
    )
  }

  getgenre(ids: number[], page: number = 1){
    const genreParam = ids.join(',');
    const url = `${this.baseUrl}/discover/movie?api_key=${this.apiKey}&language=es-ES&with_genres=${genreParam}&page=${page}`;
    return this.http.get<any>(url).pipe(
      catchError(err =>{
        console.warn('❌ Error en getGenre:', err);
        return of({results: []})
      })
    )
  }

  getActor(id: number){
    const url = `${this.baseUrl}/person/${id}?api_key=${this.apiKey}&language=es-ES`;
    return this.http.get<any>(url).pipe(
      catchError(err =>{
        console.warn(`❌ Error en getActor(${id}):`, err);
        return of(null)
      })
    )
  }

  getActorBasicMovies(actorId: number) {
    const url = `${this.baseUrl}/person/${actorId}/movie_credits?api_key=${this.apiKey}&language=es-ES`;
    
    return this.http.get<any>(url).pipe(
      map(data => data.cast || []),
      catchError(() => of([]))
    );
  }

  getActorMovies(actorId: number, quantity: number){
    const url = `${this.baseUrl}/person/${actorId}/movie_credits?api_key=${this.apiKey}&language=es-ES`;
    
    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error obteniendo películas para el actor con id ${actorId}:`, err);
        return of({ cast: [] });
      }),
      map((data) =>
        data.cast
          .filter((m: any) => !!m.release_date)
          .sort((a: any, b: any) =>
            b.popularity - a.popularity
          )
          .slice(0, quantity)
      ),
      switchMap((movies: any[]) => {
        if (!movies.length) return of([]);
        const requests = movies.map(movie => this.getMoviesDetails(movie.id));
        return forkJoin(requests);
      })
    );
  }

}




// getMoviesBySearch(
  //   list: string, 
  //   page: number = 1,  
  //   search: string = "",
  // ) {

  //   const url = `${this.baseUrl}/search/movie?api_key=${this.apiKey}&language=es-ES&query=${search}&page=${page}`

  //   return this.http.get<any>(url).pipe(
  //     catchError((err) => {
  //     console.warn(`❌ Error en getMoviesList(${list}):`, err);
  //     return of({ results: [] });
  //     }),
  //     map((data) => data.results),
  //     switchMap((movies) => {
  //       const requests = movies.map((movie: any) =>
  //         this.getMoviesDetails(movie.id)
  //       );
  //       return forkJoin(requests);
  //     }),
  //   );
  // }