export const TMDB_CONFIG = {
  apiKey: '9a2ec51d8789bbd08b84f8e0d29ed4d0',
  baseUrl: 'https://api.themoviedb.org/3'
};

export const TMDB_FILTER_CONFIG: {
  movie: (keyof MovieFilters)[];
  tv: (keyof TvFilters)[];
} = {
  movie: [
    'sort_by',
    'with_genres',
    'primary_release_date.gte',
    'primary_release_date.lte',
    'vote_average.gte',
    'vote_count.gte',
    'with_runtime.gte',
    'include_adult',
  ],
  tv: [
    'with_genres',
    'first_air_date_year',
    'first_air_date.gte',
    'first_air_date.lte',
    'with_original_language',
    'vote_average.gte',
    'vote_average.lte',
    'vote_count.gte',
    'with_networks',
    'with_watch_providers',
    'watch_region',
    'sort_by'
  ]
};

export interface MovieFilters {
  with_genres?: number | string;
  year?: number;
  'primary_release_date.gte'?: string;
  'primary_release_date.lte'?: string;
  'primary_release_year'?: string;
  with_original_language?: string;
  'vote_average.gte'?: number;
  'vote_average.lte'?: number;
  'vote_count.gte'?: number;
  'with_runtime.gte'?: number;
  'with_runtime.lte'?: number;
  include_adult?: boolean;
  with_watch_providers?: string;
  watch_region?: string;
  sort_by?: string;
  page?: number;
}

export interface TvFilters {
  with_genres?: number | string;
  first_air_date_year?: number;
  'first_air_date.gte'?: string;
  'first_air_date.lte'?: string;
  with_original_language?: string;
  'vote_average.gte'?: number;
  'vote_average.lte'?: number;
  'vote_count.gte'?: number;
  with_networks?: string;
  with_watch_providers?: string;
  watch_region?: string;
  sort_by?: string;
  page?: number;
}


export const CategoryMap: Record<string, Record<string, any>> = {
  popular: {
    sort_by: 'popularity.desc',
  },
  top_rated: {
    sort_by: 'vote_average.desc',
    'vote_count.gte': 200, 
  },
  upcoming: {
    'primary_release_date.gte': new Date().toISOString().split('T')[0],
    sort_by: 'primary_release_date.asc',
  },
  now_playing: {
    'primary_release_date.gte': new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    'primary_release_date.lte': new Date().toISOString().split('T')[0],
    sort_by: 'popularity.desc',
  },
};