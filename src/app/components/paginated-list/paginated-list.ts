import { Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, Input, Output } from '@angular/core';
import { Placeholder } from '../../shared/placeholder/placeholder';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TruncatePipe } from '../../core/pipes/truncate-pipe';

import { MatIcon } from '@angular/material/icon';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-paginated-list',
  imports: [Placeholder, RouterModule, CommonModule, TruncatePipe, MatIcon, TranslateModule],
  templateUrl: './paginated-list.html',
  styleUrl: './paginated-list.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PaginatedList{


  @Input() type: 'movie' | 'tv' = 'movie'
  @Input() list: any;
  @Input() currentPage = 1;
  @Input() totalPages = 0;
  @Output() pageChange = new EventEmitter<number>();

  getTitle(item: any): string {
    if (!item) return '';
    return this.type === 'movie'
      ? item.title || item.name || ''
      : item.name || item.title || '';
  }

  changePage(page: number | string) {

    const pageNumber = typeof page === 'string' ? Number(page) : page;

    if (!pageNumber || pageNumber < 1 || pageNumber > this.totalPages) return;

    this.pageChange.emit(pageNumber);
    
  }

  get pagesToShow(): (number | string)[] {
    const pages: (number | string)[] = [];

    if (this.totalPages <= 7) {

      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (this.currentPage > 4) {
        pages.push('...');
      }

      const start = Math.max(2, this.currentPage - 2);
      const end = Math.min(this.totalPages - 1, this.currentPage + 2);
      for (let i = start; i <= end; i++) {
        pages.push(i); // i = 8 entonces start = 7 y end = 9 se hace push de [7,8,9] por el for
      }

      if (this.currentPage < this.totalPages - 3) {
        pages.push('...');
      }

      pages.push(this.totalPages);
    }
    
    return pages;
  }

}
