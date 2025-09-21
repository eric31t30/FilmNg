import { Component, Input, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-images-model',
  imports: [ CommonModule],
  templateUrl: './images-model.html',
  styleUrl: './images-model.scss'
})
export class ImagesModel {
  @Input() images: any[] = [];
  @Input() type: 'posters' | 'backdrops' = 'posters';
}
