import { ResolveFn } from '@angular/router';
import { TmdbService } from '../services/tmdb';
import { inject } from '@angular/core';
import { forkJoin, of } from 'rxjs';

export const movieDetailsResolver: ResolveFn<any> = (route, state) => {

  const tmdb = inject(TmdbService)
  const id = Number(route.paramMap.get('id'));
  
  return forkJoin({
    type: of<'movie'>('movie'),
    details: tmdb.getMediaDetails('movie', id, 'videos,credits'),
    providers: tmdb.getWatchProviders('movie', id),
    similar: tmdb.getMediaByRelationType('movie', id, "similar", 1, []),
    recommendations: tmdb.getMediaByRelationType('movie', id, "recommendations", 1, []),
    images: tmdb.getMediaImages('movie', id)
  });
};
