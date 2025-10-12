import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';
import { ViewportScroller } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MovieDetailPlaceholder } from '../../shared/movie-detail-placeholder/movie-detail-placeholder';

import { MediaList } from '../../components/media-list/media-list';

import { MediaDetailType } from '../../core/config/media-details-type';
import { MediaHero } from '../../components/media-subcomponents/media-hero/media-hero';
import { MediaSynopsis } from '../../components/media-subcomponents/media-synopsis/media-synopsis';
import { MediaTrailer } from '../../components/media-subcomponents/media-trailer/media-trailer';
import { MediaSeasons } from '../../components/media-subcomponents/media-seasons/media-seasons';
import { MediaCast } from '../../components/media-subcomponents/media-cast/media-cast';
import { MediaWatch } from '../../components/media-subcomponents/media-watch/media-watch';
import { MediaInfo } from '../../components/media-subcomponents/media-info/media-info';
import { MediaGallery } from '../../components/media-subcomponents/media-gallery/media-gallery';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-media-detail',
  standalone: true,
  imports: [CommonModule, MediaList,
    RouterModule, MovieDetailPlaceholder,
    MediaHero, MediaSynopsis, 
    MediaTrailer,MediaSeasons, MediaCast, 
    MediaWatch, MediaInfo, MediaGallery,
    TranslateModule
  ],
  templateUrl: './media-detail.html',
  styleUrl: './media-detail.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MediaDetail implements OnInit{

  route = inject(ActivatedRoute)
  tmdb = inject(TmdbService)
  scroller = inject(ViewportScroller);

  mediaType = signal<'movie' | 'tv'>('movie');

  media = signal<any | null>(null);
  mediaTrailer = signal<any | null>(null);
  mediaCast = signal<any | null>(null);
  actorCharacter: any;

  creation = signal<any | null>(null);
  mediaDirector = signal<any | null>(null);
  mediaWriter = signal<any | null>(null);
  similarMedia = signal<any | null>(null);
  recommendedMedia = signal<any | null>(null);
  posters = signal<any | null>(null);
  backdrops = signal<any | null>(null);

  originalLanguage = signal<string | any>('');
  watchProviders = signal<any | null>(null);

  tabOptions: string[] = [];
  tabType: string = '';

  loading = signal(true)

  stars = signal<any | null>(null)

  requiredFields: string[] = ['title', 'release_date', 'runtime', 'genres', 'vote_average', 'poster_path'];

  isHovered = false;

  adaptMovie(details: any): MediaDetailType {
    return {
      budget: details.budget,
      id: details.id,
      type: 'movie',
      title: details.title,
      tagline: details.tagline,
      overview: details.overview,
      releaseYear: details.release_date ?? '',
      revenue: details.revenue,
      runtime: details.runtime,
      genres: details.genres ?? [],
      poster_path: details.poster_path,
      backdrop_path: details.backdrop_path,
      vote_average: details.vote_average,
      vote_count: details.vote_count,
      original_language: details.original_language,
      homepage: details.homepage,
      credits: details.credits,
      videos: details.videos,
      production_companies: details.production_companies ?? [],
      creation: {
        director: {
          name: details.credits.crew.find((p: any) => p.job === 'Director')?.name,
          id: details.credits.crew.find((p: any) => p.job === 'Director')?.id
        },
        writer: {
          name: details.credits.crew.find((p: any) => p.job === 'Writer')?.name,
          id: details.credits.crew.find((p: any) => p.job === 'Writer')?.id
        },
      }
    };
  }

  adaptTv(details: any): MediaDetailType {
    return {
      id: details.id,
      type: 'tv',
      title: details.name,
      tagline: details.tagline,
      overview: details.overview,
      releaseYear: details.first_air_date ?? '',
      runtime: details.episode_run_time?.[0] ?? null,
      genres: details.genres ?? [],
      poster_path: details.poster_path,
      backdrop_path: details.backdrop_path,
      vote_average: details.vote_average,
      vote_count: details.vote_count,
      original_language: details.original_language,
      homepage: details.homepage,
      credits: details.credits,
      videos: details.videos,
      production_companies: details.production_companies ?? [],
      creation: {
        director: {
          name: details.created_by?.[0]?.name,
          id: details.created_by?.[0]?.id
        }
      },
      status:  this.setStatus(details.status),
      number_of_seasons: details.number_of_seasons,
      number_of_episodes: details.number_of_episodes,
      showType: details.type,
      seasons: details.seasons
    };
  }
 
  processData({ type, details, providers, similar, recommendations, images }: any): void {

    this.mediaType.set(type);

    // Details
    const adapted = type === 'movie' ? this.adaptMovie(details) : this.adaptTv(details);
    this.media.set(adapted);
    console.log(this.media().production_companies);
    
    
    // Trailer
    let trailer = details.videos.results.filter((video: any) => 
      video.site === 'YouTube' &&
      video.type === 'Trailer' &&
      video.official === true
    ).slice(0, 2);
    
    if (!trailer) {
      trailer = details.videos.results.find((video: any) =>
        video.site === 'YouTube' && video.type === 'Trailer'
      );
    }
    const uniqueByPrefix = trailer.reduce((acc: any[], curr: any) => {
      const prefix = curr.id.substring(0, 6);
      if (!acc.some(t => t.id.substring(0, 6) === prefix)) {
        acc.push(curr);
      }
      return acc;
    }, []);
    this.mediaTrailer.set(uniqueByPrefix);
    
    // Cast
    const cast = details.credits.cast  
      .filter((c: any) => c.known_for_department === 'Acting' && c.profile_path && c.character)
      .sort((a: any, b: any) => a.order - b.order)
      .slice(0, 10)
      .map((c: any)=>({
        ...c,
        mainCharacter: c.character.split('/')[0].trim(),
        allCharacters: c.character.split('/').length
      }))
    this.mediaCast.set(cast);
    
  
    // Crew
  
    this.mediaDirector.set(this.media().director) 
    this.mediaWriter.set(this.media().writer)

    this.creation.set(this.media().creation);
    console.log(this.creation());
    

    // Idioma original

    const displayNames = new Intl.DisplayNames(['es'], { type: 'language' });
    const code = details.original_language ?? 'en';
    this.originalLanguage.set(displayNames.of(code) ?? code);

    // Providers

    const region = Intl.DateTimeFormat().resolvedOptions().locale.split('-')[1]?.toUpperCase();
    const country = providers.results[region] ? region : 'US';
    const result = providers.results[country];
    const providersMap: Record<string, any> = {};
    if (result?.flatrate) providersMap['flatrate'] = result.flatrate;
    if (result?.rent) providersMap['rent'] = result.rent;
    if (result?.buy) providersMap['buy'] = result.buy;
    this.watchProviders.set(providersMap);
    this.tabOptions = Object.keys(providersMap);
    this.tabType = this.tabOptions[0];

    // Related movies

    this.similarMedia.set(similar);
    
    this.recommendedMedia.set(recommendations);

    // images

    let posters = images.posters.filter((p: any) => p.iso_639_1 === null || p.iso_639_1 === 'xx');
    if (posters.length === 0) {
      posters = images.posters; // fallback a todos
    }
    this.posters.set(posters.slice(0, 9));
    
    let backdrops = images.backdrops.filter((b: any) => b.iso_639_1 === null || b.iso_639_1 === 'xx');
    if (backdrops.length === 0) {
      backdrops = images.backdrops;
    }
    this.backdrops.set(backdrops.slice(0, 9));
    
    this.scroller.scrollToPosition([0, 0]);

    const starsArr = Array.from({ length: Math.round(this.media().vote_average / 2) });
    this.stars.set(starsArr) 

    this.loading.set(false);
    
  };

  ngOnInit(): void {
    this.route.data.subscribe(({ mediaData }) => {
      
      if (mediaData) {
        this.processData(mediaData);
      } 
    });
  }

  hasValidWatchProviders(): boolean {
    const providers = this.watchProviders();
    if (!providers) return false;

    return Object.values(providers).some((arr) => Array.isArray(arr) && arr.length > 0);
  }

  hasItems<T>(arr: T[] | undefined | null): boolean {
    return Array.isArray(arr) && arr.length > 0;
  }

  setStatus(status: string):string {

    switch (status) {
      case 'Returning Series':
        return 'En emisión';
      case 'Planned':
        return 'Planeada';
      case 'In Production':
        return 'En producción';
      case 'Ended':
        return 'Finalizada';
      case 'Canceled':
        return 'Cancelada';
      case 'Pilot':
        return 'Piloto';
      default:
        return 'Desconocido';
    }
  }
}