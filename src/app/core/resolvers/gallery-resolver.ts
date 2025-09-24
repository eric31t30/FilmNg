import { ResolveFn } from '@angular/router';
import { forkJoin } from 'rxjs';

import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';

export const galleryResolver: ResolveFn<any> = (route, state) => {
  
  const tmdb = inject(TmdbService)
  const id = Number(route.paramMap.get('id'));

  return forkJoin({
    details: tmdb.getMediaDetails('movie', id, 'videos,credits'),
    images: tmdb.getMediaImages('movie', id)
  });
};
