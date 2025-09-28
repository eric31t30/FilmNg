import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';
import { MatIcon } from '@angular/material/icon';

import { Placeholder } from '../../shared/placeholder/placeholder';

@Component({
  selector: 'app-movie-list',
  imports: [RuntimeFormatPipe, MatIcon, CommonModule, RouterModule, Placeholder],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MovieList {

  @Input() type: 'movie' | 'tv' = 'movie'
  @Input() category:string = ''
  @Input() movieList:any[] = []

  getItemTitle(item: any): string {
    return this.type === 'movie' ? item.title : item.name;
  }
  
  getItemDate(item: any): string {
    const date = this.type === 'movie' ? item.release_date : item.first_air_date;
    return date ? date.split('-')[0] : '';
  }

  getItemRuntime(item: any): any {
    if (this.type === 'movie') return item.runtime;
    if (this.type === 'tv') return item.episode_run_time?.[0] || null;
    return null;
  }

}
