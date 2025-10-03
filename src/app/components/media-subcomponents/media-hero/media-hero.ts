import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Placeholder } from '../../../shared/placeholder/placeholder';

import { MatIcon } from '@angular/material/icon';
import { RuntimeFormatPipe } from '../../../core/pipes/runtime-format-pipe';

@Component({
  selector: 'app-media-hero',
  imports: [ CommonModule ,Placeholder, RouterModule, MatIcon, RuntimeFormatPipe ],
  templateUrl: './media-hero.html',
  styleUrl: './media-hero.scss'
})
export class MediaHero {
  @Input() media: any;
  @Input() isHovered: boolean = false;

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
      case 'War & Politics':
        return 'Guerra y política';
      case 'Soap':
        return 'Telenovela';
      default:
        return genre;
    }
  }
}
