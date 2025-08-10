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
    }
];
