import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';
import { catchError, forkJoin, map, of } from 'rxjs';

export const discoverSearchResolver: ResolveFn<any> = (route, state) => {
  const tmdb = inject(TmdbService);

  const mediaType = (route.paramMap.get('mediaType') || 'movie') as 'movie' | 'tv';
  console.log(mediaType);

  const sortBy = route.queryParamMap.get('sort_by') || undefined;
  const page = +(route.queryParamMap.get('page') || 1);
  const withGenres = route.queryParamMap.get('with_genres') || undefined;

  const yearFrom = route.queryParamMap.get(
    mediaType === 'movie' ? 'primary_release_date.gte' : 'first_air_date.gte'
  );
  const yearTo = route.queryParamMap.get(
    mediaType === 'movie' ? 'primary_release_date.lte' : 'first_air_date.lte'
  );

  const rating = route.queryParamMap.get('vote_average.gte');
  const runtime = route.queryParamMap.get('with_runtime.gte');
  const voteCount = route.queryParamMap.get('vote_count.gte');
  const includeAdult = route.queryParamMap.get('include_adult');
  const categoryKey = route.queryParamMap.get('category');

  let request$;
  if (categoryKey) {
    request$ = tmdb.getMediaBasicList(mediaType, categoryKey, page);
  } else {
    request$ = tmdb.getDiscover(mediaType, {
      page,
      sort_by: sortBy,
      with_genres: withGenres,
      [mediaType === 'movie' ? 'primary_release_date.gte' : 'first_air_date.gte']: yearFrom || undefined,
      [mediaType === 'movie' ? 'primary_release_date.lte' : 'first_air_date.lte']: yearTo || undefined,
      'vote_average.gte': rating || undefined,
      'with_runtime.gte': runtime || undefined,
      'vote_count.gte': voteCount || undefined,
      include_adult: includeAdult || undefined,
    });
  }

  return forkJoin({
    discover: request$,
    genres: tmdb.getGenresList(mediaType)
  }).pipe(
    map(({ discover, genres }) => ({
      ...discover,
      total_pages: Math.min(discover.total_pages, 100),
      genres,
      category: categoryKey || null,
      mediaType // devolvemos para usar en el componente
    })),
    catchError(err => {
      console.error('[Resolver] Error:', err);
      return of({ results: [], total_pages: 0, page: 1, genres: [] });
    })
  );
};
