import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';
import { forkJoin, of } from 'rxjs';

export const tvShowDetailsResolver: ResolveFn<any> = (route, state) => {
  
  const tmdb = inject(TmdbService)
  const id = Number(route.paramMap.get('id'));
  
  return forkJoin({
    type: of<'tv'>('tv'),
    details: tmdb.getMediaDetails('tv', id, 'videos,credits'),
    providers: tmdb.getWatchProviders('tv', id),
    similar: tmdb.getMediaByRelationType('tv', id, "similar", 1, []),
    recommendations: tmdb.getMediaByRelationType('tv', id, "recommendations", 1, []),
    images: tmdb.getMediaImages('tv', id)
  });
};
