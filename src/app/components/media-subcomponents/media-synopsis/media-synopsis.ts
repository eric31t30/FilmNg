import { Component, Input } from '@angular/core';
import {CommonModule} from '@angular/common';

import { RouterModule } from '@angular/router';
import { mapGenre } from '../../../shared/utils/mapGenre';

@Component({
  selector: 'app-media-synopsis',
  standalone: true,
  imports: [ CommonModule, RouterModule ],
  templateUrl: './media-synopsis.html',
  styleUrl: './media-synopsis.scss'
})
export class MediaSynopsis {
  @Input() media:any;
  @Input() creation: any;
  @Input() mediaDirector = '';
  @Input() mediaWriter = '';
  
  getMappedGenre(genre: string){
    return mapGenre(genre);
  }
}
