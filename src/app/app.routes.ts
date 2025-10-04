import { Routes } from '@angular/router';

import { categorySearchResolver } from './core/resolvers/category-search-resolver';
import { movieDetailsResolver } from './core/resolvers/movie-details-resolver';
import { searchResultResolver } from './core/resolvers/search-result-resolver';
import { genreSearchResolver } from './core/resolvers/genre-search-resolver';
import { actorSearchResolver } from './core/resolvers/actor-search-resolver';
import { discoverSearchResolver } from './core/resolvers/discover-search-resolver';
import { galleryResolver } from './core/resolvers/gallery-resolver';
import { tvShowDetailsResolver } from './core/resolvers/tv-show-details-resolver';
import { discoverMoviesResolver } from './core/resolvers/discover-movie-search-resolver';
import { discoverTvResolver } from './core/resolvers/discover-tv-search-resolver';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home').then(m => m.Home)
    },
    {
        path: 'movie/:id',
        loadComponent: () => import('./pages/media-detail/media-detail').then(m => m.MediaDetail),
        resolve: {
            mediaData: movieDetailsResolver
        },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'tv/:id',
        loadComponent: () => import('./pages/media-detail/media-detail').then(m => m.MediaDetail),
        resolve: {
            mediaData: tvShowDetailsResolver
        },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'gallery/:media/:type/:id',
        loadComponent: () => import('./pages/gallery/gallery').then(m => m.Gallery),
        resolve: { data: galleryResolver},
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'gallery/:media/:type/:season/:id',
        loadComponent: () => import('./pages/gallery/gallery').then(m => m.Gallery),
        resolve: { data: galleryResolver},
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'project',
        loadComponent: () => import('./pages/about-project/about-project').then(m => m.AboutProject),
    },
    {
        path: 'search/page/:mediaType/:page',
        loadComponent: () => import('./pages/search-results/search-results').then(m => m.SearchResults),
        resolve: { mediaData: searchResultResolver},
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
      path: 'search',
      redirectTo: 'search/page/1',
      pathMatch: 'full'
    },
    {
        path: 'discover/movie',
        loadComponent: () => import('./pages/discover-search/discover-search').then(m => m.DiscoverSearch),
        resolve: { data: discoverMoviesResolver },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
     {
        path: 'discover/tv',
        loadComponent: () => import('./pages/discover-search/discover-search').then(m => m.DiscoverSearch),
        resolve: { data: discoverTvResolver },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'actor/:id',
        loadComponent: () => import('./pages/actor-details/actor-details').then(m => m.ActorDetails),
        resolve: { actorData: actorSearchResolver },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'movies/:category',
        loadComponent: () => import('./pages/movies-category/movies-category').then(m => m.MoviesCategory),
        resolve:{
            movies: categorySearchResolver
        },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: 'genres/:genreId',
        loadComponent: () => import('./pages/genre-search/genre-search').then(m => m.GenreSearch),
        resolve: { genreData: genreSearchResolver },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },

];
