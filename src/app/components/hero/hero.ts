import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';

import { register } from 'swiper/element/bundle';
import Swiper from 'swiper';

register();


@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterModule, RuntimeFormatPipe, MatIconModule, TranslateModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Hero {
  swiperInstance: Swiper | undefined;
  @Input() moviesDataHero:any[] = [];

  currentIndex: number = 0;
  isFading = false;

  constructor(private cdr: ChangeDetectorRef) {}

  onSwiperRealIndexChange(event: any) {
    this.isFading = true;
    this.cdr.detectChanges();
    
    setTimeout(() => {
      this.currentIndex = event.detail[0].realIndex;
      this.cdr.detectChanges();

      this.isFading = false;
      this.cdr.detectChanges();
    
    }, 600);
  }
}
