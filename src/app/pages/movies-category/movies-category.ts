import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

import { PaginatedList } from '../../components/paginated-list/paginated-list';
import { SkeletonList } from '../../shared/skeleton-list/skeleton-list';


@Component({
  selector: 'app-movies-category',
  imports: [PaginatedList, SkeletonList, RouterModule],
  templateUrl: './movies-category.html',
  styleUrl: './movies-category.scss'
})
export class MoviesCategory implements OnInit{

  route = inject(ActivatedRoute)
  router = inject(Router)

  list = signal<any[]>([])
  currentPage: number = 0;
  totalPages: number = 0;
  category: string | null = ''
  loading = signal(false)
  categories = [
    {category: 'populares', endpoint: 'popular'},
    {category: 'mejor valoradas', endpoint: 'top_rated'},
    {category: 'proximamente', endpoint: 'upcoming'},
    {category: 'en cines', endpoint: 'now_playing'}
  ]


  ngOnInit(): void {

    this.route.data.subscribe((data:any) =>{
      const res = data['movies'];
      this.loading.set(true);

      this.list.set(res.results)
      this.totalPages = res.total_pages
      this.currentPage = Number(this.route.snapshot.queryParamMap.get('page') || 1)
      this.category = this.route.snapshot.paramMap.get('categoria')
      console.log(this.route);
      console.log(res);

      this.loading.set(false)
    })
  }

  onPageChange(page: number){
    this.router.navigate(['peliculas', this.category], {queryParams: {page}})
    
  }

  categoryType(category: string | null): string{
    switch(category){
      case 'popular': return 'populares';
      case 'top_rated': return 'mejor valoradas';
      case 'upcoming': return 'proximamente';
      case 'now_playing': return 'en cines'
      default: return 'desconocido'

    }
  }
}
