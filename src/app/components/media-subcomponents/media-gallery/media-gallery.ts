import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-media-gallery',
  standalone: true,
  imports: [ RouterModule, TranslateModule ],
  templateUrl: './media-gallery.html',
  styleUrl: './media-gallery.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]

})
export class MediaGallery {
  @Input() media: any;
  @Input() posters: any;
  @Input() backdrops: any;
}
