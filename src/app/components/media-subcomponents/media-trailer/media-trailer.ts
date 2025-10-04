import { Component, Input } from '@angular/core';
import { YouTubePlayer } from '@angular/youtube-player';

@Component({
  selector: 'app-media-trailer',
  imports: [ YouTubePlayer ],
  templateUrl: './media-trailer.html',
  styleUrl: './media-trailer.scss'
})
export class MediaTrailer {

  @Input() mediaTrailer: any;
}
