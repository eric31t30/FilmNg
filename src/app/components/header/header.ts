import { Component, ElementRef, HostListener, inject, OnInit, Renderer2, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';

import { TmdbService } from '../../core/services/tmdb';
import { MatIcon } from '@angular/material/icon';

import { TranslateService } from '@ngx-translate/core';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageService } from '../../core/services/language-service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIcon, ReactiveFormsModule, TranslateModule],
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

  openLanguage = false;
  selectedLanguage = 'en';
  languages = [
    { code: 'en', name: 'Inglés' },
    { code: 'es', name: 'Español' },
    { code: 'it', name: 'Italiano' },
    { code: 'fr', name: 'Frances' },
    { code: 'de', name: 'Aleman' },
    { code: 'pt', name: 'Português' },
    { code: 'ja', name: 'Japones' },
  ];

  constructor(
    private translate: TranslateService,
    private langService: LanguageService
  ) {
    const savedLang = localStorage.getItem('lang') || 'en';

    this.translate.addLangs(['en', 'es', 'it']);
    this.translate.setDefaultLang('en');
    this.translate.use(savedLang);

    this.selectedLanguage = savedLang;
    this.langService.setLanguage(savedLang);
  }

  switchLanguage(lang: string) {

    location.reload();
    
    this.openLanguage = false;
    this.selectedLanguage = lang;

    this.translate.use(lang);
    localStorage.setItem('lang', lang);

    this.langService.setLanguage(lang);

    console.log(`🌐 Idioma cambiado a: ${lang}`);
  }

  category(type: 'movie' | 'tv') {
    if (type === 'movie') {
      return ['upcoming', 'popular', 'top_rated', 'now_playing'];
    } else {
      return ['airing_today', 'on_the_air', 'popular', 'top_rated'];
    }
  }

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

    this.tmdb.getGenresList('movie').subscribe((data:any) => {
      this.genres.set(data);
    });
    
  }

  onSearch(){
    const query = this.searchControl.value?.trim();
    console.log(query);
    
    if(query){
      this.router.navigate(['/search/page/movie/1'], { queryParams: { q: query } });
      this.openNavBar = false;
      this.searchControl.setValue('')
    }
  }
}
