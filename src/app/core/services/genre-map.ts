import { TranslateService } from '@ngx-translate/core';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GenreMapService {

  private genreMap: Record<string, string> = {
    'Sci-Fi & Fantasy': 'GENRES.SCI_FI_FANTASY',
    'Action & Adventure': 'GENRES.ACTION_ADVENTURE',
    'Kids': 'GENRES.KIDS',
    'News': 'GENRES.NEWS',
    'Talk': 'GENRES.TALK',
    'Reality': 'GENRES.REALITY',
    'War & Politics': 'GENRES.WAR_POLITICS',
    'Soap': 'GENRES.SOAP'
  };

  constructor(private translate: TranslateService) {}

  getGenreName(genreName: string): string {
    const key = this.genreMap[genreName];
    return key ? this.translate.instant(key) : genreName;
  }
}
