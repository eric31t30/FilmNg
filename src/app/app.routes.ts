import { Routes } from '@angular/router';

import { movieDetailsResolver } from './core/resolvers/movie-details-resolver';
import { searchResultResolver } from './core/resolvers/search-result-resolver';
import { galleryResolver } from './core/resolvers/gallery-resolver';
import { tvShowDetailsResolver } from './core/resolvers/tv-show-details-resolver';
import { discoverMoviesResolver } from './core/resolvers/discover-movie-search-resolver';
import { discoverTvResolver } from './core/resolvers/discover-tv-search-resolver';
import { personSearchResolver } from './core/resolvers/person-search-resolver';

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
        path: 'person/:id',
        loadComponent: () => import('./pages/person-details/person-details').then(m => m.PersonDetails),
        resolve: { personData: personSearchResolver },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange'
    },
    {
        path: '**',
        loadComponent: () => import('./pages/page-404/page-404').then(m => m.Page404),
    },
];
