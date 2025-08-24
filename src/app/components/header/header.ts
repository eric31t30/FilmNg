import { Component, inject, OnInit, signal } from '@angular/core';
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

  searchControl = new FormControl('');
  openBar: boolean = false;
  openNavBar: boolean = false;
  genres = signal<any[]>([])

  constructor(private router: Router) {}
  tmdb = inject(TmdbService)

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
