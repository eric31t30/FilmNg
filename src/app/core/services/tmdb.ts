import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, Observable, switchMap, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {

  private apiKey = '9a2ec51d8789bbd08b84f8e0d29ed4d0'
  private baseUrl = 'https://api.themoviedb.org/3';

  constructor(private http: HttpClient) {}

  getMoviesList(list: string, page: number = 1,  requiredFields: string[] = []) {
    const url = `${this.baseUrl}/movie/${list}?api_key=${this.apiKey}&language=es-ES&page=${page}`;

    return this.http.get<any>(url).pipe(
      map((data) => {
        const movies = data.results;
        return requiredFields.length
        ? movies.filter((m: any) =>
            requiredFields.every((field) => m[field])
          )
        : movies;
      }),
      switchMap((movies) => {
        const requests = movies.map((movie: any) =>
          this.getMoviesDetails(movie.id)
        );
        return forkJoin(requests);
      })
    );
  }

  getMoviesDetails(id: number, appendToResponse?: string) {
    let url = `${this.baseUrl}/movie/${id}?api_key=${this.apiKey}&language=es-ES`;
    
    if (appendToResponse) {
      url += `&append_to_response=${appendToResponse}`;
    }
    return this.http.get<any>(url);
  }

  getWatchMovies(id: number) {
    let url = `https://api.themoviedb.org/3/movie/${id}/watch/providers?api_key=${this.apiKey}`;

    return this.http.get<any>(url);
  }
}
