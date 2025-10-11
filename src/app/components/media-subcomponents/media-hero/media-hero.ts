import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Placeholder } from '../../../shared/placeholder/placeholder';

import { MatIcon } from '@angular/material/icon';
import { RuntimeFormatPipe } from '../../../core/pipes/runtime-format-pipe';
import { GenreMapService } from '../../../core/services/genre-map';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-media-hero',
  imports: [ CommonModule ,Placeholder, RouterModule, MatIcon, RuntimeFormatPipe, TranslateModule ],
  templateUrl: './media-hero.html',
  styleUrl: './media-hero.scss'
})
export class MediaHero {
  @Input() media: any;
  @Input() isHovered: boolean = false;

  constructor(private genreMap: GenreMapService) {}

  getMappedGenre(name: string) {
    return this.genreMap.getGenreName(name);
  }
}
