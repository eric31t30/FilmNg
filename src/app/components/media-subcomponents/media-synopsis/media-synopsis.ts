import { Component, Input } from '@angular/core';
import {CommonModule} from '@angular/common';

import { RouterModule } from '@angular/router';
import { GenreMapService } from '../../../core/services/genre-map';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-media-synopsis',
  standalone: true,
  imports: [ CommonModule, RouterModule, TranslateModule ],
  templateUrl: './media-synopsis.html',
  styleUrl: './media-synopsis.scss'
})
export class MediaSynopsis {
  @Input() media:any;
  @Input() creation: any;
  @Input() mediaDirector = '';
  @Input() mediaWriter = '';
  
  constructor(private genreMap: GenreMapService) {}

  getMappedGenre(name: string) {
    return this.genreMap.getGenreName(name);
  }
}
