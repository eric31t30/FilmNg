import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatIcon } from '@angular/material/icon';
import { RuntimeFormatPipe } from '../../../core/pipes/runtime-format-pipe';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-media-info',
  imports: [ CommonModule, MatIcon, RuntimeFormatPipe, TranslateModule ],
  templateUrl: './media-info.html',
  styleUrl: './media-info.scss'
})
export class MediaInfo {
  @Input() media: any;
  @Input() mediaType: any;
  @Input() originalLanguage: any;
  @Input() stars: any;


  getShowType(type: any) {
    switch(type){
      case 'Scripted': 
        return 'Serie guionizada';
      case 'Miniseries': 
        return 'Miniserie';
      case 'Documentary': 
        return 'Documental';
      case 'News': 
        return 'Noticias';
      case 'Reality': 
        return 'Reality show';
      case 'Talk Show': 
        return 'Talk Show';
      case 'Video': 
        return 'Especial';
      default: return type;
    }
  }

}
