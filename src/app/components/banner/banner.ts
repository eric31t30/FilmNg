import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit} from '@angular/core';
import { RouterModule } from '@angular/router';
import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';
import { MatIconModule } from '@angular/material/icon';

import { register } from 'swiper/element/bundle';
import Swiper from 'swiper';

register();



@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule, RouterModule, RuntimeFormatPipe, MatIconModule],
  templateUrl: './banner.html',
  styleUrls: ['./banner.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Banner implements OnInit{

  swiperInstance: Swiper | undefined;
  @Input() moviesDataBanner:any[] = [];

  currentIndex: number = 0;
  currentMovie: any = null
  isFading = false;

  constructor(private cdr: ChangeDetectorRef) {}

  onSwiperRealIndexChange(event: any) {
    this.isFading = true;
    this.cdr.detectChanges();
    
    setTimeout(() => {
      this.currentIndex = event.detail[0].realIndex;
      this.cdr.detectChanges();
      this.currentMovie = this.moviesDataBanner[this.currentIndex]
      this.isFading = false;
      this.cdr.detectChanges();
    
    }, 600);
  }

  ngOnInit(): void {
    this.currentMovie = this.moviesDataBanner[this.currentIndex];
  }
}


