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

  @Input() category:string = ''
  @Input() movieList:any[] = []
}
