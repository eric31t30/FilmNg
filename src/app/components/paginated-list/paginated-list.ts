import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Placeholder } from '../../shared/placeholder/placeholder';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-paginated-list',
  imports: [Placeholder, RouterModule],
  templateUrl: './paginated-list.html',
  styleUrl: './paginated-list.scss'
})
export class PaginatedList{


  @Input() list: any;
  @Input() currentPage = 1;
  @Input() totalPages = 0;
  @Output() pageChange = new EventEmitter<number>();

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.pageChange.emit(page);
    }
  }

}
