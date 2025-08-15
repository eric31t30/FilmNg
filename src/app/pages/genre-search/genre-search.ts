import { Component, inject, OnInit } from '@angular/core';
import { TmdbService } from '../../core/services/tmdb';
import { PaginatedList } from '../../components/paginated-list/paginated-list';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-genre-search',
  imports: [],
  templateUrl: './genre-search.html',
  styleUrl: './genre-search.scss'
})
export class GenreSearch implements OnInit{

  route = inject(ActivatedRoute)

  ngOnInit(): void {
    this.route.data.subscribe((data) =>{
      console.log(data['genreData']);
      
    })
    
    
  }
}
