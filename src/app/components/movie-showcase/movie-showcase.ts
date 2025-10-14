import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Placeholder } from '../../shared/placeholder/placeholder';

import { TruncatePipe } from '../../core/pipes/truncate-pipe';
import { MatIconModule } from '@angular/material/icon';

import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-movie-showcase',
  imports: [CommonModule, RouterModule, Placeholder, TruncatePipe, MatIconModule, TranslateModule],
  templateUrl: './movie-showcase.html',
  styleUrl: './movie-showcase.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MovieShowcase{

  @Input() movieList:any[] = []

  windowWidth: number = window.innerWidth
}
 

