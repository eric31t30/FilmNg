import { Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, Input, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';

import { Placeholder } from '../../shared/placeholder/placeholder';

@Component({
  selector: 'app-top-list',
  imports: [RouterModule, Placeholder],
  templateUrl: './top-list.html',
  styleUrl: './top-list.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TopList {

  @Input() details: any[] = []
  
  @ViewChild('swiper', { static: false }) swiperRef!: ElementRef;

  ngAfterViewInit() {
    const swiperEl = this.swiperRef.nativeElement;
    swiperEl.freeMode = {
      enabled: true,
      momentum: false,
    };
    swiperEl.initialize();
  }

}
