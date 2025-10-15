import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { TmdbService } from '../../core/services/tmdb';

import { MatIcon } from '@angular/material/icon';
import { PaginatedList } from '../../components/paginated-list/paginated-list';
import { ViewportScroller } from '@angular/common';
import { SkeletonList } from '../../shared/skeleton-list/skeleton-list';
import { PlaceholderNoContent } from '../../shared/placeholder-no-content/placeholder-no-content';

import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-search-results',
  imports: [PaginatedList, SkeletonList, RouterModule, ReactiveFormsModule, MatIcon, TranslateModule, PlaceholderNoContent],
  templateUrl: './search-results.html',
  styleUrl: './search-results.scss'
})
export class SearchResults implements OnInit{

  route = inject(ActivatedRoute)
  router = inject(Router);
  tmdb = inject(TmdbService)
  scroller = inject(ViewportScroller)

  list = signal<any[]>([])
  searchControl = new FormControl('');
  search: string = "";
  currentPage: number = 0;
  totalPages: number = 0;

  loading = signal(false);
  
  type: 'movie' | 'tv' = 'movie'
  mediaType = signal<'movie' | 'tv'>('movie')
  
  ngOnInit(): void {

    this.route.data.subscribe((data) => {
      this.loading.set(true)
      const res = data['mediaData'];
      const elements = res.results.sort((a:any, b:any) => b.popularity - a.popularity);
      
      this.list.set(elements);
      
      this.totalPages = res.total_pages;
      this.currentPage = Number(this.route.snapshot.paramMap.get('page')) || 1;
      this.search = this.route.snapshot.queryParamMap.get('q') || '';
      this.loading.set(false)
    });

    this.route.paramMap.subscribe(params => {
      const type = params.get('mediaType') as 'movie' | 'tv';
      if (type) this.mediaType.set(type);
    });

    this.searchControl.valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter((value: any) => value.length > 2)
    )

    this.getRange(2)
  }

  onPageChange(page: number) {
    this.router.navigate(['/search/page', this.mediaType(), page], { queryParams: { q: this.search } });
  }

  getRange(n: number) {
    const array = Array.from({ length: n });
    console.log(array.length.toString());
    
    return array.length.toString();
  }

  onSearch(input: HTMLInputElement){
    const query = this.searchControl.value?.trim();
    console.log(query);
    
    if(query){
      this.router.navigate(['/search/page/', this.mediaType(), '1'], { queryParams: { q: query } });
      this.searchControl.setValue(''),
      input.blur();
    }
  }
}
