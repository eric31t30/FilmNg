import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import {NavigationEnd, Router } from '@angular/router';

import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { RootSkeleton } from './shared/root-skeleton/root-skeleton';

import { LoaderBar } from './core/services/loader-bar';
import { filter } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header , Footer, RootSkeleton],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App{
  protected title = 'filmng';

  loader = inject(LoaderBar)
  router = inject(Router);

  firstLoad = signal(true);

  ngOnInit() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        if (this.firstLoad()) {
          this.firstLoad.set(false);
        }
      });
  }

  constructor(private translate: TranslateService) {
    this.translate.addLangs(['en', 'es']);
    this.translate.setDefaultLang('es');

    // const savedLang = localStorage.getItem('lang');
    // const browserLang = this.translate.getBrowserLang();
    // this.translate.use(savedLang || (browserLang?.match(/en|es/) ? browserLang : 'es')); 
  }

  switchLanguage(lang: string) {
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
  }
  
}
