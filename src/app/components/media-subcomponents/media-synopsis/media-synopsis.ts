import { Component, Input } from '@angular/core';
import {CommonModule} from '@angular/common';

import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-media-synopsis',
  standalone: true,
  imports: [ CommonModule, RouterModule ],
  templateUrl: './media-synopsis.html',
  styleUrl: './media-synopsis.scss'
})
export class MediaSynopsis {
  @Input() media:any;
  @Input() mediaDirector = '';
  @Input() mediaWriter = '';
  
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
