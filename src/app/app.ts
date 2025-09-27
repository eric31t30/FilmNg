import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';

import { LoaderBar } from './core/services/loader-bar';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header , Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App{
  protected title = 'filmng';

  loader = inject(LoaderBar)
  
}
