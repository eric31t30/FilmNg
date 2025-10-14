import { Component, Input } from '@angular/core';
import { YouTubePlayer } from '@angular/youtube-player';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-media-trailer',
  imports: [ YouTubePlayer, TranslateModule ],
  templateUrl: './media-trailer.html',
  styleUrl: './media-trailer.scss'
})
export class MediaTrailer {

  @Input() mediaTrailer: any;
}
