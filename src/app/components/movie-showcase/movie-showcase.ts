import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Placeholder } from '../../shared/placeholder/placeholder';

import { TruncatePipe } from '../../core/pipes/truncate-pipe';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-movie-showcase',
  imports: [CommonModule, RouterModule, Placeholder, TruncatePipe, MatIconModule],
  templateUrl: './movie-showcase.html',
  styleUrl: './movie-showcase.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MovieShowcase{

  @Input() movieList:any[] = []

  windowWidth: number = window.innerWidth
}
 

