import { Component, Input, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-media-gallery',
  imports: [ CommonModule ],
  templateUrl: './media-gallery.html',
  styleUrl: './media-gallery.scss'
})
export class MediaGallery {
  @Input() title!: string;
  @Input() items: any[] = [];
  @Input() itemTemplate!: TemplateRef<any>;
}
