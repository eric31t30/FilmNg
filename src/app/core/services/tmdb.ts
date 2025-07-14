import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {

  private apiKey = '9a2ec51d8789bbd08b84f8e0d29ed4d0'
  private baseUrl = 'https://api.themoviedb.org/3';

  constructor(private http: HttpClient) {}

  getPopularMovies(type: string, page: number = 1): Observable<any> {
    const url = `${this.baseUrl}/movie/${type}?api_key=${this.apiKey}&language=es-SPANISH&page=${page}`;
    
    return this.http.get(url);
  }
}
