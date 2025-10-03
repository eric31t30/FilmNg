import { ResolveFn } from '@angular/router';
import { forkJoin, of, switchMap } from 'rxjs';

import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';

export const galleryResolver: ResolveFn<any> = (route, state) => {
  
  const tmdb = inject(TmdbService)
  const id = Number(route.paramMap.get('id'));
  const media = route.paramMap.get('media') as 'movie' | 'tv';
  const season = Number(route.paramMap.get('season')) || 1;

  return forkJoin({
    details: tmdb.getMediaDetails(media, id, 'videos,credits'),
    images: tmdb.getMediaImages(media, id),
    season: tmdb.getSeason(id, season)
  });
};
