import { Component, Input, OnInit, OnChanges, SimpleChanges, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatIcon } from '@angular/material/icon';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-media-seasons',
  imports: [ CommonModule, RouterModule, MatIcon, TranslateModule],
  templateUrl: './media-seasons.html',
  styleUrl: './media-seasons.scss'
})
export class MediaSeasons implements OnChanges{
  @Input() media: any;

  mainSeasons = signal<any>([]);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['media']?.currentValue) {
      const media = changes['media'].currentValue;
      this.mainSeasons.set(media.seasons.filter((s: any) => s.season_number > 0).slice().reverse());
    }
  }
}
