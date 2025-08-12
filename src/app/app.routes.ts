import { Routes } from '@angular/router';
import { MovieResolver } from './core/movie.resolver';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home').then(m => m.Home)
    },
    {
        path: 'movie/:id',
        loadComponent: () => import('./pages/movie-detail/movie-detail').then(m => m.MovieDetail),
        resolve: {
            movieData: MovieResolver
        }
    },
    {
        path: 'projecto',
        loadComponent: () => import('./pages/about-project/about-project').then(m => m.AboutProject),
    },
    {
        path: 'busqueda',
        loadComponent: () => import('./pages/search-results/search-results').then(m => m.SearchResults),
    },
    {
        path: 'busqueda/page/:page',
        loadComponent: () => import('./pages/search-results/search-results').then(m => m.SearchResults),
    }
];
