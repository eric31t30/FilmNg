import { Component, effect, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';

import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { RootSkeleton } from './shared/root-skeleton/root-skeleton';

import { LoaderBar } from './core/services/loader-bar';
import { filter } from 'rxjs';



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
  
}
