import { Injectable } from '@angular/core';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';

import NProgress from 'nprogress';
import 'nprogress/nprogress.css';


NProgress.configure({ parent: '#app-header', showSpinner: false });

@Injectable({ providedIn: 'root' })
export class LoaderBar {

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        NProgress.start();
      } else if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        NProgress.done();
      }
    });
  }
}
