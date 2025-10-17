import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { forkJoin, switchMap, map, of, Observable  } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { TMDB_CONFIG, TMDB_FILTER_CONFIG } from '../config/tmdb.config';
import { LanguageService } from './language-service';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {

  constructor(
    private http: HttpClient,
    private langService: LanguageService
  ) {}

  private  apiKey = TMDB_CONFIG.apiKey;
  private  baseUrl = TMDB_CONFIG.baseUrl;

  private readonly filterConfig = TMDB_FILTER_CONFIG;

  getMediaList(
    mediaType: 'movie' | 'tv',
    list: string,
    page: number = 1,
    requiredFields: string[] = [],
    useTrending: boolean = false
  ) {
    const trending = useTrending ? `/trending/${mediaType}/${list}` : `/${mediaType}/${list}`;
    const url = `${this.baseUrl}${trending}?api_key=${this.apiKey}&language=${this.langService.tmdbLang}&page=${page}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getMediaList(${list}):`, err);
        return of({ results: [] });
      }),
      map((data) => data.results as any[]),
      switchMap((mediaItems: any[]) => {
        if (!mediaItems.length) return of([]);
        const requests = mediaItems.map((item: any) =>
          this.getMediaDetails(mediaType, item.id)
        );
        return forkJoin(requests);
      }),
      map((detailedMedia: any[]) => {
        if (requiredFields.length === 0) return detailedMedia;
        return detailedMedia.filter((media: any) =>
          requiredFields.every((field) => media[field] !== undefined && media[field] !== null)
        );
      })
    );
  }

  //para usar el trending el usetrending deber ser true y list deber ser week o day 

  getMediaDetails(
    mediaType: 'movie' | 'tv', 
    id: number, 
    appendToResponse?: string
  ) {
    let url = `${this.baseUrl}/${mediaType}/${id}?api_key=${this.apiKey}&language=${this.langService.tmdbLang}`;

    if (appendToResponse) {
      url += `&append_to_response=${appendToResponse}`;
    }

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getMediaDetails(${mediaType}:${id}):`, err);
        return of({});
      })
    );
  }

  getMediaBasicList(
    mediaType: 'movie' | 'tv',
    list: string,
    page: number = 1,
    requiredFields: string[] = [],
    useTrending: boolean = false
  ) {
    const trending = useTrending ? `/trending/${mediaType}/${list}` : `/${mediaType}/${list}`;
    const url = `${this.baseUrl}${trending}?api_key=${this.apiKey}&language=${this.langService.tmdbLang}&page=${page}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getMediaBasicList(${list}):`, err);
        return of({ results: [], total_pages: 0, total_results: 0 });
      }),
      map((data) => {
        const results = requiredFields.length === 0 
          ? data.results 
          : data.results.filter((media: any) =>
              requiredFields.every((field) => media[field] !== undefined && media[field] !== null)
            );

        return {
          results,
          total_pages: data.total_pages,
          total_results: data.total_results
        };
      })
    );
  }

  getHeroMovies() {

    const trending1$ = this.getMediaList('movie', 'week', 1, [], true);
    const trending2$ = this.getMediaList('movie', 'week', 2, [], true);
    const topRated$ = this.getMediaList('movie', 'top_rated', 1);
    const popular$ = this.getMediaList('movie', 'popular', 1, []);

    return forkJoin([trending1$, trending2$, topRated$, popular$]).pipe(
      map(([trending1, trending2, topRated, popular]) => {
        const combined = [...trending1, ...trending2, ...topRated, ...popular];

        const unique = combined.filter(
          (item, index, self) => index === self.findIndex(m => m.id === item.id)
        );

        const filtered = unique.filter((m: any) => {
          const releaseYear = m.release_date ? parseInt(m.release_date.split('-')[0], 10) : 0;
          return (
            m.vote_average >= 6 &&
            m.backdrop_path &&
            m.vote_count >= 100 &&
            releaseYear >= 2010
          );
        });

        const shuffled = filtered.sort(() => Math.random() - 0.5);

        return shuffled;
      }),
      catchError(err => {
        console.warn('❌ Error en getHeroMovies:', err);
        return of([]);
      })
    );
  }

  getWatchProviders(mediaType: 'movie' | 'tv', id: number) {
    const url = `${this.baseUrl}/${mediaType}/${id}/watch/providers?api_key=${this.apiKey}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getWatchProviders(${mediaType}, ${id}):`, err);
        return of({ results: {} });
      })
    );
  }

  getMediaByRelationType(
    mediaType: 'movie' | 'tv',
    id: number,
    relation: 'similar' | 'recommendations',
    page: number = 1,
    requiredFields: string[] = []
  ) {
    const url = `${this.baseUrl}/${mediaType}/${id}/${relation}?api_key=${this.apiKey}&language=${this.langService.tmdbLang}&page=${page}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getMediaByRelationType(${mediaType}, ${id}, ${relation}):`, err);
        return of({ results: [] });
      }),
      map((data) => data.results || []),
      switchMap((items: any[]) => {
        if (!items.length) return of([]);

        const requests = items.map((item) =>
          this.getMediaDetails(mediaType, item.id)
        );
        return forkJoin(requests);
      }),
      map((detailedItems: any[]) => {
        if (!requiredFields.length) return detailedItems;
        return detailedItems.filter((item: any) =>
          requiredFields.every((field) => item[field] !== undefined && item[field] !== null)
        );
      })
    );
  }

  getMediaBySearch(
    mediaType: 'movie' | 'tv',
    query: string,
    page: number = 1
  ) {
    const url = `${this.baseUrl}/search/${mediaType}?api_key=${this.apiKey}&language=${this.langService.tmdbLang}&query=${encodeURIComponent(query)}&page=${page}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error en getMediaBySearch(${mediaType}, "${query}")`, err);
        return of({ results: [], total_pages: 0, total_results: 0 });
      }),
      map((data) => ({
        results: data.results || [],
        total_pages: data.total_pages || 0,
        total_results: data.total_results || 0,
      }))
    );
  }

  getGenresList(mediaType: 'movie' | 'tv') {
    const url = `${this.baseUrl}/genre/${mediaType}/list?api_key=${this.apiKey}&language=${this.langService.tmdbLang}`;
    return this.http.get<any>(url).pipe(
      catchError(err => {
        console.warn(`❌ Error en getGenresList(${mediaType}):`, err);
        return of({ genres: [] });
      }),
      map(data => data.genres || [])
    );
  }

  getMediaByGenre(
    mediaType: 'movie' | 'tv',
    ids: number[],
    page: number = 1
  ) {
    const genreParam = ids.join(',');
    const url = `${this.baseUrl}/discover/${mediaType}?api_key=${this.apiKey}&language=${this.langService.tmdbLang}&with_genres=${genreParam}&page=${page}`;

    return this.http.get<any>(url).pipe(
      catchError(err => {
        console.warn(`❌ Error en getMediaByGenre(${mediaType}):`, err);
        return of([]);
      })
    );
  }

  getPersonDetails(id: number) {
    const url = `${this.baseUrl}/person/${id}?api_key=${this.apiKey}&language=${this.langService.tmdbLang}`;

    return this.http.get<any>(url).pipe(
      catchError(err => {
        console.warn(`❌ Error en getPersonDetails(${id}):`, err);
        return of(null);
      })
    );
  }

  getPersonSocialMedia(id: number) {
    const url = `${this.baseUrl}/person/${id}/external_ids?api_key=${this.apiKey}&language=${this.langService.tmdbLang}`;

    return this.http.get<any>(url).pipe(
      catchError(err => {
        console.warn(`❌ Error en getPersonSocialMedia(${id}):`, err);
        return of(null);
      })
    );
  }

  getPersonCredits(personId: number, mediaType: 'movie' | 'tv' = 'movie'): Observable<{ cast: any[]; crew: any[] }> {
    const url = `${this.baseUrl}/person/${personId}/${mediaType}_credits?api_key=${this.apiKey}&language=${this.langService.tmdbLang}`;
    
    return this.http.get<any>(url).pipe(
      map(data => ({
        cast: data.cast || [],
        crew: data.crew || []
      })),
      catchError(err => {
        console.warn(`❌ Error en getPersonCredits(${personId}, ${mediaType}):`, err);
        return of({ cast: [], crew: [] });
      })
    );
  }

  getPersonTopCredits(
    mediaType: 'movie' | 'tv' = 'movie',
    personId: number,
    quantity: number = 10
  ): Observable<{ cast: any[]; crew: any[] }> {
    const url = `${this.baseUrl}/person/${personId}/${mediaType}_credits?api_key=${this.apiKey}&language=${this.langService.tmdbLang}`;

    return this.http.get<any>(url).pipe(
      catchError((err) => {
        console.warn(`❌ Error obteniendo ${mediaType}_credits para persona ${personId}:`, err);
        return of({ cast: [], crew: [] });
      }),
      switchMap((data) => {
        const dateField = mediaType === 'movie' ? 'release_date' : 'first_air_date';

        const filteredCast = (data.cast || [])
          .filter((m: any) => !!m[dateField])
          .sort((a: any, b: any) => b.popularity - a.popularity)
          .slice(0, quantity);

        const filteredCrew = (data.crew || [])
          .filter((m: any) => !!m[dateField])
          .sort((a: any, b: any) => b.popularity - a.popularity)
          .slice(0, quantity);

        const castRequests: Observable<any>[] = filteredCast.map((item: any) => this.getMediaDetails(mediaType, item.id));
        const crewRequests: Observable<any>[] = filteredCrew.map((item: any) => this.getMediaDetails(mediaType, item.id));

        return forkJoin({
          cast: castRequests.length ? forkJoin(castRequests) : of([]),
          crew: crewRequests.length ? forkJoin(crewRequests) : of([])
        });
      })
    );
  }


  getMediaImages(type: 'movie' | 'tv', id: number) {
    const url = `${this.baseUrl}/${type}/${id}/images?api_key=${this.apiKey}&include_image_language=null,en`;

    return this.http.get<any>(url).pipe(
      map((res) => ({
        ...res,
        backdrops: res.backdrops.filter((img: any) => !img.iso_639_1),
        posters: res.posters.filter((img: any) => !img.iso_639_1),
      })),
      catchError(err => {
        console.warn(`❌ Error en getMediaImages(${id}):`, err);
        return of(null);
      })
    );
  }

  getDiscover(type: 'movie' | 'tv', filters: Record<string, any>): Observable<any> {
    let params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', '${this.langService.tmdbLang}');
      
    for (const key of this.filterConfig[type]) {
      if (filters[key] !== undefined && filters[key] !== null && filters[key] !== '') {
        params = params.set(key, filters[key]);
      }
    };

    const page = filters['page'] ?? 1;
    params = params.set('page', page);
  
    return this.http.get(`${this.baseUrl}/discover/${type}`, { params });
  }

  getSeason(id: number, season: number): Observable<any> {
    const url = `${this.baseUrl}/tv/${id}/season/${season}?api_key=${this.apiKey}&language=${this.langService.tmdbLang}`;
    return this.http.get<any>(url);
  }

}