import { Routes } from '@angular/router';

import { SearchResultsResolver } from './core/search.result.resolver';
import { GenreSearch } from './core/resolvers/genre.search.resolver';
import { ActorSearch } from './core/resolvers/actor.search.resolver';
import { categorySearchResolver } from './core/resolvers/category-search-resolver';
import { movieDetailsResolver } from './core/resolvers/movie-details-resolver';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home').then(m => m.Home)
    },
    {
        path: 'movie/:id',
        loadComponent: () => import('./pages/movie-detail/movie-detail').then(m => m.MovieDetail),
        resolve: {
            movieData: movieDetailsResolver
        },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'peliculas/:categoria',
        loadComponent: () => import('./pages/movies-category/movies-category').then(m => m.MoviesCategory),
        resolve:{
            movies: categorySearchResolver
        },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'proyecto',
        loadComponent: () => import('./pages/about-project/about-project').then(m => m.AboutProject),
    },
    {
        path: 'busqueda/page/:page',
        loadComponent: () => import('./pages/search-results/search-results').then(m => m.SearchResults),
        resolve: { moviesData: SearchResultsResolver },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
      path: 'busqueda',
      redirectTo: 'busqueda/page/1',
      pathMatch: 'full'
    },
    {
        path: 'generos/:genreId',
        loadComponent: () => import('./pages/genre-search/genre-search').then(m => m.GenreSearch),
        resolve: { genreData: GenreSearch },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'actor/:id',
        loadComponent: () => import('./pages/actor-details/actor-details').then(m => m.ActorDetails),
        resolve: { actorData: ActorSearch },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },

];
