import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';

import { PaginatedList } from '../../components/paginated-list/paginated-list';
import { ViewportScroller } from '@angular/common';
import { SkeletonList } from '../../shared/skeleton-list/skeleton-list';

@Component({
  selector: 'app-search-results',
  imports: [PaginatedList, SkeletonList],
  templateUrl: './search-results.html',
  styleUrl: './search-results.scss'
})
export class SearchResults implements OnInit{

  route = inject(ActivatedRoute)
  router = inject(Router);
  tmdb = inject(TmdbService)
  scroller = inject(ViewportScroller)

  list = signal<any[]>([])
  search: string = "";
  currentPage: number = 0;
  totalPages: number = 0;

  loading = signal(false);
  
  ngOnInit(): void {

    this.route.data.subscribe((data) => {
      this.loading.set(true)
      const res = data['moviesData'];
      const elements = res.results.sort((a:any, b:any) => b.popularity - a.popularity);
      
      this.list.set(elements);
      
      this.totalPages = res.total_pages;
      this.currentPage = Number(this.route.snapshot.paramMap.get('page')) || 1;
      this.search = this.route.snapshot.queryParamMap.get('q') || '';
      this.loading.set(false)
    });

    this.getRange(2)
  }

  onPageChange(page: number) {
    this.router.navigate(['/search/page', page], { queryParams: { q: this.search } });
  }

  getRange(n: number) {
    const array = Array.from({ length: n });
    console.log(array.length.toString());
    
    return array.length.toString();
  }
}
