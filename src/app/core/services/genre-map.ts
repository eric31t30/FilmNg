import { TranslateService } from '@ngx-translate/core';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GenreMapService {

  private genreMap: Record<string, string> = {
    'Sci-Fi & Fantasy': 'GENRES.SCI_FI_FANTASY',
    'Action & Adventure': 'GENRES.ACTION_ADVENTURE',
    'War & Politics': 'GENRES.WAR_POLITICS',
    'Action': 'GENRES.ACTION',
    'Adventure': 'GENRES.ADVENTURE',
    'Animation': 'GENRES.ANIMATION',
    'Comedy': 'GENRES.COMEDY',
    'Crime': 'GENRES.CRIME',
    'Documentary': 'GENRES.DOCUMENTARY',
    'Drama': 'GENRES.DRAMA',
    'Family': 'GENRES.KIDS',
    'Fantasy': 'GENRES.FANTASY',
    'History': 'GENRES.HISTORY',
    'Horror': 'GENRES.HORROR',
    'Music': 'GENRES.MUSIC',
    'Mystery': 'GENRES.MYSTERY',
    'Romance': 'GENRES.ROMANCE',
    'Science Fiction': 'GENRES.SCI_FI_FANTASY',
    'Suspense': 'GENRES.THRILLER',
    'TV Movie': 'GENRES.TV_MOVIE',
    'Terror': 'GENRES.HORROR',
    'Thriller': 'GENRES.THRILLER',
    'War': 'GENRES.WAR',
    'Western': 'GENRES.WESTERN',
    'Kids': 'GENRES.KIDS',
    'News': 'GENRES.NEWS',
    'Talk': 'GENRES.TALK',
    'Reality': 'GENRES.REALITY',
    'Soap': 'GENRES.SOAP'
  };

  constructor(private translate: TranslateService) {}

  getGenreName(genreName: string): string {
    const key = this.genreMap[genreName];
    return key ? this.translate.instant(key) : genreName;
  }
}
