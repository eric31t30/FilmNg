import { ResolveFn } from '@angular/router';
import { forkJoin, of, switchMap } from 'rxjs';

import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';

export const galleryResolver: ResolveFn<any> = (route, state) => {
  const tmdb = inject(TmdbService);
  const id = Number(route.paramMap.get('id'));
  const media = route.paramMap.get('media') as 'movie' | 'tv';
  const type = route.paramMap.get('type'); // images, cast, seasons, etc.
  const seasonParam = route.paramMap.get('season');

  const requests: any = {
    details: tmdb.getMediaDetails(media, id, 'videos,credits'),
    images: tmdb.getMediaImages(media, id),
  };

  if (seasonParam) {
    const season = Number(seasonParam);
    requests.season = tmdb.getSeason(id, season);
  }

  return forkJoin(requests);
};