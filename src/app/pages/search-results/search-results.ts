import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';

import { PaginatedList } from '../../components/paginated-list/paginated-list';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-search-results',
  imports: [PaginatedList],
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

    this.route.paramMap.subscribe(params => {
      const page = Number(params.get('page')) || 1;
      const search = this.route.snapshot.queryParamMap.get('query') || '';
      this.search = search;
      this.getMovies(page);
    });

    this.route.queryParamMap.subscribe(params => {
      const search = params.get('query') || '';
      if (search !== this.search) {
        this.search = search;
        const page = Number(this.route.snapshot.paramMap.get('page')) || 1;
        this.getMovies(page);
      }
    });
  }

  getMovies(page: number = 1) {
    this.currentPage = page;
    this.loading.set(true);
    
    this.tmdb.getMoviesBySearch(this.search, page).subscribe((res: any) => {
        setTimeout(() => {
          this.list.set(res.results);
          this.totalPages = res.total_pages;
          this.loading.set(false);
        }, 500); 
    });
  }

  onPageChange(page: number) {
    this.getMovies(page);
    
    setTimeout(() => {
      this.router.navigate(['/busqueda/page', page], { queryParams: {  query: this.search }});
    }, 500);
    
  }
}
