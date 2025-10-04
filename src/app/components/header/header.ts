import { Component, computed, ElementRef, HostListener, inject, OnInit, Renderer2, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';

import { TmdbService } from '../../core/services/tmdb';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIcon, ReactiveFormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit{

  router = inject(Router)
  tmdb = inject(TmdbService)
  eRef = inject(ElementRef);
  renderer = inject(Renderer2);

  searchControl = new FormControl('');
  openBar: boolean = false;
  openNavBar: boolean = false;
  genres = signal<any[]>([])
  
  openGenres = false;
  openCategories = false;
  openTv = false;
  openMovie = false;

  categories = [
    {
      category: 'Proximamente', endpoint: 'upcoming'
    },
    {
      category: 'Populares', endpoint: 'popular'
    },
    {
      category: 'Mejor valoradas', endpoint: 'top_rated'
    },
    {
      category: 'En cines', endpoint: 'now_playing'
    }
  ]

  category(type: 'movie' | 'tv') {
    if(type == 'movie'){
      return [
        { category: 'Próximamente',     endpoint: 'upcoming' },
        { category: 'Populares',        endpoint: 'popular' },
        { category: 'Mejor valoradas',  endpoint: 'top_rated' },
        { category: 'En cines',         endpoint: 'now_playing' }
      ]
    }else{
      return [
        { category: 'En emisión hoy',           endpoint: 'airing_today' },
        { category: 'Actualmente en emisión',   endpoint: 'on_the_air' },
        { category: 'Populares',                endpoint: 'popular' },
        { category: 'Mejor valoradas',          endpoint: 'top_rated' }
      ]
    }
  };

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event) {
    if (this.openGenres && !this.eRef.nativeElement.contains(event.target)) {
      this.openGenres = false;
    }

    if (this.openCategories && !this.eRef.nativeElement.contains(event.target)) {
      this.openCategories = false;
    }
  }

  toggleGenres() {
    this.openGenres = !this.openGenres;
  }

  ngOnInit(): void {
    
    this.searchControl.valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter((value: any) => value.length > 2)
    )
    .subscribe(value => {
      console.log('Buscando:', value);
    });

    this.tmdb.getGenresList('movie').subscribe((data:any) => {
      this.genres.set(data);
    });
    
  }

  onSearch(){
    const query = this.searchControl.value?.trim();
    if(query){
      this.router.navigate(['/search'], { queryParams: { q: query } });
      this.openNavBar = false;
      this.searchControl.setValue('')
    }
  }
}
