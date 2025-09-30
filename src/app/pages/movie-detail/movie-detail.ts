import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';
import { ViewportScroller } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MovieDetailPlaceholder } from '../../shared/movie-detail-placeholder/movie-detail-placeholder';

import { MediaList } from '../../components/media-list/media-list';
import { Placeholder } from '../../shared/placeholder/placeholder';

import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';
import { MatIcon } from '@angular/material/icon';

import { MediaDetail } from '../../core/config/media-details-type';
import { MediaHero } from '../../components/media-subcomponents/media-hero/media-hero';
import { MediaSynopsis } from '../../components/media-subcomponents/media-synopsis/media-synopsis';
import { MediaTrailer } from '../../components/media-subcomponents/media-trailer/media-trailer';
import { MediaCast } from '../../components/media-subcomponents/media-cast/media-cast';
import { MediaWatch } from '../../components/media-subcomponents/media-watch/media-watch';
import { MediaInfo } from '../../components/media-subcomponents/media-info/media-info';
import { MediaGallery } from '../../components/media-subcomponents/media-gallery/media-gallery';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, MediaList, Placeholder, 
    RuntimeFormatPipe, MatIcon, 
    RouterModule, MovieDetailPlaceholder,
    MediaHero, MediaSynopsis, 
    MediaTrailer, MediaCast, 
    MediaWatch, MediaInfo, MediaGallery
  ],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MovieDetail implements OnInit{

  route = inject(ActivatedRoute)
  tmdb = inject(TmdbService)
  scroller = inject(ViewportScroller);

  mediaType = signal<'movie' | 'tv'>('movie');

  movie = signal<any | null>(null);
  movieTrailer = signal<any | null>(null);
  movieCast = signal<any | null>(null);
  actorCharacter: any;
  movieDirector = signal<any | null>(null);
  movieWriter = signal<any | null>(null);
  similarMovies = signal<any | null>(null);
  recommendedMovies = signal<any | null>(null);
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

  adaptMovie(details: any): MediaDetail {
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
      director: details.credits.crew.find((p: any) => p.job === 'Director')?.name,
      writer: details.credits.crew.find((p: any) => p.job === 'Writer')?.name
    };
  }

  adaptTv(details: any): MediaDetail {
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
      director: details.created_by?.[0]?.name ?? null,
      status:  this.setStatus(details.status),
    };
  }
 
  processData({ type, details, providers, similar, recommendations, images }: any): void {

    this.mediaType.set(type);

    // Details
    const adapted = type === 'movie' ? this.adaptMovie(details) : this.adaptTv(details);
    this.movie.set(adapted);
    console.log(details);

    console.log(this.movie())
    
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
    this.movieTrailer.set(uniqueByPrefix);
    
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
    this.movieCast.set(cast);
    
  
    // Crew
  
    this.movieDirector.set(this.movie().director) 
    this.movieWriter.set(this.movie().writer)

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

    this.similarMovies.set(similar);
    
    this.recommendedMovies.set(recommendations);

    // images

    this.posters.set(images.posters.filter((poster: any) => poster.iso_639_1 === null).slice(0, 9));

    this.backdrops.set(images.backdrops.filter((backdrop: any) => backdrop.iso_639_1 === null).slice(0, 9));
    
    this.scroller.scrollToPosition([0, 0]);

    const starsArr = Array.from({ length: Math.round(this.movie().vote_average / 2) });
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

  handleImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'no-image.svg';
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

  getGenre(genre:any){
    
    switch (genre) {
      case 'Sci-Fi & Fantasy':
        return 'Ciencia Ficción y Fantasia';
      case 'Action & Adventure':
        return 'accion y aventura';
      case 'Kids':
        return 'Infantil';
      case 'News':
        return 'Noticias';
      case 'Talk':
        return 'Talk Show';
      case 'Reality':
        return 'Reality Show';
      default:
        return genre;
    }
  }


}