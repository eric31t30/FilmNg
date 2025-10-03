import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatIcon } from '@angular/material/icon';
import { Placeholder } from '../../../shared/placeholder/placeholder';

@Component({
  selector: 'app-media-seasons',
  imports: [ CommonModule, RouterModule, MatIcon, Placeholder ],
  templateUrl: './media-seasons.html',
  styleUrl: './media-seasons.scss'
})
export class MediaSeasons implements OnInit{
  @Input() media: any;

  mainSeasons: any[] = [];

  ngOnInit(): void {
    this.mainSeasons = this.media.seasons.filter((s: any) => s.season_number > 0);
  }
}
