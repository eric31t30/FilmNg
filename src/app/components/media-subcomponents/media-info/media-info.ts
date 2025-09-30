import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatIcon } from '@angular/material/icon';
import { RuntimeFormatPipe } from '../../../core/pipes/runtime-format-pipe';

@Component({
  selector: 'app-media-info',
  imports: [ CommonModule, MatIcon, RuntimeFormatPipe ],
  templateUrl: './media-info.html',
  styleUrl: './media-info.scss'
})
export class MediaInfo {
  @Input() media: any;
  @Input() mediaType: any;
  @Input() originalLanguage: any;
  @Input() stars: any;
}
