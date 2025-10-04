import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Placeholder } from '../../../shared/placeholder/placeholder';

import { MatIcon } from '@angular/material/icon';
import { RuntimeFormatPipe } from '../../../core/pipes/runtime-format-pipe';
import { mapGenre } from '../../../shared/utils/mapGenre';

@Component({
  selector: 'app-media-hero',
  imports: [ CommonModule ,Placeholder, RouterModule, MatIcon, RuntimeFormatPipe ],
  templateUrl: './media-hero.html',
  styleUrl: './media-hero.scss'
})
export class MediaHero {
  @Input() media: any;
  @Input() isHovered: boolean = false;

  getMappedGenre(genre: string){
    return mapGenre(genre);
  }
}
