import { Component, inject, OnInit, signal } from '@angular/core';
import { TmdbService } from '../../core/services/tmdb';
import { PaginatedList } from '../../components/paginated-list/paginated-list';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-genre-search',
  imports: [PaginatedList],
  templateUrl: './genre-search.html',
  styleUrl: './genre-search.scss'
})
export class GenreSearch implements OnInit{

  route = inject(ActivatedRoute)
  router = inject(Router)

  list = signal<any[]>([])
  currentPage: number = 0;
  totalPages: number = 0;
  loading = signal(true)
  genreId = 0;

  ngOnInit(): void {
    this.route.data.subscribe(data => {
      this.loading.set(true)
      const res = data['genreData'];
      console.log(res);
      
      this.list.set(res.results);
      this.currentPage = res.page;
      this.totalPages = res.total_pages;
      this.genreId = Number(this.route.snapshot.paramMap.get('genreId'));
      this.loading.set(false)
    });
    
    
  }

  onPageChange(page: number) {
    this.router.navigate(['/genres', this.genreId], { queryParams: { page } });
  }
}
