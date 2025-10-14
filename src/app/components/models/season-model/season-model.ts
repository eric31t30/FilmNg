import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RuntimeFormatPipe } from '../../../core/pipes/runtime-format-pipe';
import { MatIcon } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

import { Placeholder } from '../../../shared/placeholder/placeholder';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-season-model',
  standalone: true,
  imports: [CommonModule, RuntimeFormatPipe, MatIcon, RouterModule, Placeholder, TranslateModule],
  templateUrl: './season-model.html',
  styleUrl: './season-model.scss',
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class SeasonModel implements OnInit{

  @Input() media: any;
  @Input() season: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  count = 20;

  ngOnInit(): void {
    this.route.paramMap.subscribe(() => {
      this.count = 20
    });
  }

  showMoreEpisodes(): void {
    this.count = Math.min(this.count + 20, this.season.episodes.length);
  }

  goToSeason(seasonNumber: number, mediaId: number) {
    const currentSeason = Number(this.route.snapshot.paramMap.get('season'));
  
    if (seasonNumber !== currentSeason) {
      this.router.navigate(
        ['/gallery', 'tv', 'season', seasonNumber, mediaId],
        { replaceUrl: true }
      );
    }

  }

  getEpisodeStatus(episode: any): 'upcoming' | 'available' {
    if (!episode?.air_date) return 'upcoming';
    
    const today = new Date();
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const episodeDate = new Date(episode.air_date);
    
    if (episodeDate.getTime() > todayOnly.getTime()) {
      return 'upcoming';
    }

    return 'available';
  }

}
