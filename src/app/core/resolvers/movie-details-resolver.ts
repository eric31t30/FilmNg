import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';

export const movieDetailsResolver: ResolveFn<boolean> = (route, state) => {

  const tmdb = inject(TmdbService)
  const id = route.paramMap.get('id');
  
  return tmdb.getMediaDetails('movie', +id!, 'videos,credits');;
};
