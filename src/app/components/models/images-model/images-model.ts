import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ActivatedRoute } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-images-model',
  imports: [ CommonModule, MatIcon, TranslateModule ],
  templateUrl: './images-model.html',
  styleUrl: './images-model.scss'
})
export class ImagesModel implements OnInit{
  @Input() images: any[] = [];
  @Input() type: 'posters' | 'backdrops' = 'posters';

  constructor(private route: ActivatedRoute) {}

  count = 20;
  addImages = 20;
  imageSize = 'w1280';

  ngOnInit(): void {

    this.setItemsByViewport();

    if(this.type === 'backdrops'){
      this.imageSize = 'w1280'
    }else if (this.type === 'posters'){
      this.imageSize = 'w780'
    }
  }

  private setItemsByViewport() {
    const width = window.innerWidth;

    if (this.type === 'backdrops') {
      if (width >= 1920) {
        this.count = 24;
        this.addImages = 12;
      } else if (width >= 1280) {
        this.count = 18;
        this.addImages = 12;
      } else if (width >= 1024) {
        this.count = 12;
        this.addImages = 6;
      } else {
        this.count = 12;
        this.addImages = 12;
      }
    } else {
      if (width >= 1920) {
        this.count = 30;
        this.addImages = 18;
      } else if (width >= 1280) {
        this.count = 25;
        this.addImages = 15;
      } else if (width >= 1024) {
        this.count = 15;
        this.addImages = 6;
      } else if (width >= 700) {
        this.count = 12;
        this.addImages = 12;
      } else {
        this.count = 8;
        this.addImages = 8;
      }
    }
  }

  showMoreEpisodes(): void {
    this.count = Math.min(this.count + this.addImages, this.images.length);
  }
}
