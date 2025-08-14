import { Component, HostListener, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs/operators';

import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [RouterModule, MatIcon, ReactiveFormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit{


  searchControl = new FormControl('');
  openBar: boolean = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    
    this.searchControl.valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      filter((value: any) => value.length > 2)
    )
    
  }

  onSearch(){
    const query = this.searchControl.value?.trim();
    if(query){
      this.router.navigate(['/busqueda'], { queryParams: { q: query } });
    }
    
  }

  activeBar(event: MouseEvent){
    event.stopPropagation(); // Evita que el click se propague al documento
    this.openBar = true;
  }

  @HostListener('document:click', ['$event'])
  clickFuera(event: MouseEvent) {
    this.openBar = false;
  }

}
