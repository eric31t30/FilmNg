import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-media-cast',
  imports: [ RouterModule],
  templateUrl: './media-cast.html',
  styleUrl: './media-cast.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MediaCast {
  @Input() media: any;
  @Input() mediaCast: any;
}
