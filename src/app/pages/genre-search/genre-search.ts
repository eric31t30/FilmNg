import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal } from '@angular/core';
import { TmdbService } from '../../core/services/tmdb';
import { PaginatedList } from '../../components/paginated-list/paginated-list';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

import { SkeletonList } from '../../shared/skeleton-list/skeleton-list';

@Component({
  selector: 'app-genre-search',
  imports: [PaginatedList, MatIcon, RouterModule, SkeletonList],
  templateUrl: './genre-search.html',
  styleUrl: './genre-search.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class GenreSearch implements OnInit {

  route = inject(ActivatedRoute);
  router = inject(Router);
  tmdb = inject(TmdbService);

  list = signal<any[]>([]);
  currentPage = 1;
  totalPages = 0;
  loading = signal(true);

  genresList = signal<any[]>([]);
  openGenres = false;

  genreIds: number[] = [];
  selectedGenres: any[] = [];
  genreName = signal('');

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.genreIds = (params.get('genreId') || '')
        .split(',')
        .map(id => Number(id));
        
      if (this.genresList().length > 0) {
        this.updateSelectedGenres();
      }
    });

    this.route.data.subscribe(data => {
      this.loading.set(true);
      const res = data['genreData'];
      this.list.set(res.results);
      this.currentPage = res.page;
      this.totalPages = res.total_pages;
      this.loading.set(false);
    });

    this.tmdb.getgenresList().subscribe((data: any) => {
      this.genresList.set(data.genres);
      this.updateSelectedGenres();
    });

    console.log(this.selectedGenres);
    
  }

  updateSelectedGenres() {
    this.selectedGenres = this.genresList().filter(g => this.genreIds.includes(g.id));
    if (this.selectedGenres.length > 0) {
      this.genreName.set(this.selectedGenres.map(g => g.name).join(', '));
    } else {
      this.genreName.set("desconocido")
    }

    console.log(this.genreName);
  }

  onPageChange(page: number) {
    const ids = this.selectedGenres.map(g => g.id).join(',');
    this.router.navigate(['/generos', ids], { queryParams: { page } });
  }

  toggleGenre(genre: any) {
    if (this.selectedGenres.some(g => g.id === genre.id)) {
      this.selectedGenres = this.selectedGenres.filter(g => g.id !== genre.id);
    } else {
      this.selectedGenres = [...this.selectedGenres, genre];
    }
    const ids = this.selectedGenres.map(g => g.id).join(',');
    this.router.navigate(['/generos', ids]);
  }

  isSelected(genreId: number): boolean {
    return this.selectedGenres.some(g => g.id === genreId);
  }
}