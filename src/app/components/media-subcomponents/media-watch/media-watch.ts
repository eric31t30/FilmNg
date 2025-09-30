import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-media-watch',
  imports: [ CommonModule ],
  templateUrl: './media-watch.html',
  styleUrl: './media-watch.scss'
})
export class MediaWatch {
  @Input() mediaProviders: any;
  @Input() tabOptions: any;
  @Input() tabType: any;
}
