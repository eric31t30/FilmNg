import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-media-watch',
  imports: [ CommonModule, TranslateModule ],
  templateUrl: './media-watch.html',
  styleUrl: './media-watch.scss'
})
export class MediaWatch {
  @Input() mediaProviders: any;
  @Input() tabOptions: any;
  @Input() tabType: any;
}
