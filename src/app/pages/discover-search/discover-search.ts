import { Component, computed, ElementRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { MatIcon } from '@angular/material/icon';
import { MatExpansionModule, MatExpansionPanel, } from '@angular/material/expansion';
import { MatSliderModule } from '@angular/material/slider';

import { PaginatedList } from '../../components/paginated-list/paginated-list';
import { SkeletonList } from '../../shared/skeleton-list/skeleton-list';

@Component({
  selector: 'app-discover-search',
  imports: [PaginatedList, MatIcon, MatExpansionModule, MatSliderModule, SkeletonList],
  templateUrl: './discover-search.html',
  styleUrl: './discover-search.scss'
})
export class DiscoverSearch implements OnInit{

  route = inject(ActivatedRoute)
  router = inject(Router)

  mediaType = signal<'movie' | 'tv'>('movie');

  list = signal<any[]>([])
  currentPage: number = 0;
  totalPages: number = 0;
  loading = signal(false)

  categoryTitle = signal<any>('');
  isCategory: boolean = false;

  withGenres = signal<any[]>([]);
  isWithGenres: boolean = false;
  openGenres: boolean = false;

  sortBy: boolean = false

  queryParams = signal<{ [key: string]: any }>({});
  currentSort = signal<any>('');
  genreList = signal<any[]>([])

  selectedSort = signal<string | undefined>("")
  selectedGenres = signal<any[]>([])
  selectedYearFrom = signal<number | null>(null);
  selectedYearTo = signal<number | null>(null);
  selectedRate = signal<number | null>(0);
  selectedRuntime = signal<number | null>(0);
  selectedVoteCount = signal<number | null>(0);
  includeAdult: boolean = false;

  sortOptions = computed(() => {
    if (this.mediaType() === 'movie') {
      return [
        { label: 'Más populares',   value: 'popularity.desc' },
        { label: 'Menos populares', value: 'popularity.asc' },
        { label: 'Más recientes',   value: 'release_date.desc' },
        { label: 'Más antiguas',    value: 'release_date.asc' },
        { label: 'Mejor puntuadas', value: 'vote_average.desc' },
        { label: 'Peor puntuadas',  value: 'vote_average.asc' },
        { label: 'Título A-Z',      value: 'original_title.asc' },
        { label: 'Título Z-A',      value: 'original_title.desc' },
      ];
    } else {
      return [
        { label: 'Más populares',   value: 'popularity.desc' },
        { label: 'Menos populares', value: 'popularity.asc' },
        { label: 'Más recientes',   value: 'first_air_date.desc' },
        { label: 'Más antiguas',    value: 'first_air_date.asc' },
        { label: 'Mejor puntuadas', value: 'vote_average.desc' },
        { label: 'Peor puntuadas',  value: 'vote_average.asc' },
        { label: 'Nombre A-Z',      value: 'name.asc' },
        { label: 'Nombre Z-A',      value: 'name.desc' },
      ];
    }
  });

  touchedYearTo:boolean = false;

  openFilter: boolean = false;

  ngOnInit(): void {

    const date = new Date()
    this.selectedYearTo.set(date.getFullYear()) 

    this.route.data.subscribe((data)=>{

      this.loading.set(true)
      const res = data['data']
      
      this.mediaType.set(res.mediaType);
      this.list.set(res.results)
      this.totalPages = res.total_pages
      this.genreList.set(res.genres);  
      if(res.category){
        this.currentPage = Number(this.route.snapshot.queryParamMap.get('page') || 1);
      }else{
        this.currentPage = res.page; 
      }

      this.loading.set(false)
    })

    this.route.queryParams.subscribe((data)=>{
      this.queryParams.set(data)
    })

    this.route.queryParamMap.subscribe(params => {
      const category = params.get('category')
      const withGenres = params.get('genres');

      const sortBy = params.get('sort_by');
      const genres = params.get('with_genres');
      const yearFrom = params.get('primary_release_date.gte');
      const yearTo = params.get('primary_release_date.lte');
      const rating = params.get('vote_average.gte');
      const runtime = params.get('with_runtime.gte');
      const voteCount = params.get('vote_count.gte')
      
      if(category){
        this.isCategory = true;
        this.categoryTitle.set(category)
        console.log(this.categoryTitle());  
      }else{
        this.isCategory = false;
      }

      if(withGenres){
        this.openGenres = true;
      }else{
        this.openGenres = false;
      }

      if(withGenres && genres){
        this.isWithGenres = true;  
        this.withGenres.set(
          genres.split(',').map(id => +id)
        );  
      }else{
        this.isWithGenres = false;
      }
      
      if (sortBy) {
        this.selectedSort.set(sortBy);
        const match = this.sortOptions().find(opt => opt.value === sortBy);
        if (match) this.currentSort.set(match.label);
      }

      if (genres) {
        this.selectedGenres.set(
          genres.split(',').map(id => +id)
        );
      }

      if (yearFrom) {
        const yearFromValue = yearFrom.split("-")[0];
        this.selectedYearFrom.set(+yearFromValue);
      }

      if (yearTo) {
        const yearToValue = yearTo.split("-")[0];
        this.selectedYearTo.set(+yearToValue);
      }

      if(rating){
        this.selectedRate.set(+rating)
      }

      if(runtime){
        this.selectedRuntime.set(+runtime)
      }

      if(voteCount){
        this.selectedVoteCount.set(+voteCount)
      }
    });

    if(window.innerWidth >= 1280){
      this.openFilter = true
    }
    
  }
  
  onPageChange(page: number){
    this.router.navigate(
      ['discover/', this.mediaType()],
      { queryParams: { page }, queryParamsHandling: 'merge' }
    );
  }

  filters(event?: Event) {
  event?.preventDefault();

  const gte = this.selectedYearFrom() ? `${this.selectedYearFrom()}-01-01` : undefined;
  const lte = this.touchedYearTo && this.selectedYearTo()
    ? `${this.selectedYearTo()}-12-31`
    : undefined;

  const dateField = this.mediaType() === 'movie' ? 'primary_release_date' : 'first_air_date';

  const params: any = {
    page: 1,
    sort_by: this.selectedSort() || undefined,
    with_genres: this.selectedGenres().length ? this.selectedGenres().join(",") : undefined,
    [`${dateField}.gte`]: gte,
    [`${dateField}.lte`]: lte,
    'vote_average.gte': (this.selectedRate() ?? 0) > 0 ? this.selectedRate() : undefined,
    'with_runtime.gte': this.mediaType() === 'movie' && (this.selectedRuntime() ?? 0) > 0 ? this.selectedRuntime() : undefined,
    'vote_count.gte': (this.selectedVoteCount() ?? 0) > 0 ? this.selectedVoteCount() : undefined,
    include_adult: this.mediaType() === 'movie' && this.includeAdult == true ? this.includeAdult : undefined,
    category: undefined
  };

  this.router.navigate(
    ['discover', this.mediaType()],
    { queryParams: params, queryParamsHandling: 'merge', state: { skipScroll: true } }
  );
}

  clearFilters(){
    this.selectedSort.set(undefined);
    this.selectedGenres.set([]);
    this.selectedYearFrom.set(null);
    this.selectedYearTo.set(null);
    this.selectedRate.set(0);
    this.selectedRuntime.set(0);
    this.selectedVoteCount.set(0);
    this.includeAdult = false;

    this.filters();
  }

  closeFilter(panel: MatExpansionPanel) {
    panel.close();
  }
  
  setSort(sort: { label: string; value: string }) {
    this.selectedSort.set(sort.value);
    this.currentSort.set(sort.label)
  }

  setGenres(item: number){
    this.selectedGenres.update(genres => {
      return genres.includes(item)
        ? genres.filter(g => g !== item)
        : [...genres, item];            
    });
  }

  setYearFrom(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.selectedYearFrom.set(value ? +value : null);
  }

  setYearTo(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.selectedYearTo.set(value ? +value : null);
    this.touchedYearTo = true;
  }

  setRating(event: Event){
    const value = (event.target as HTMLInputElement).value;
    this.selectedRate.set(value ? +value : null)
  }

  setRuntime(event: Event){
    const value = (event.target as HTMLInputElement).value;
    this.selectedRuntime.set(value ? +value : null); 
  }

  setVoteCount(event: Event){
    const value = (event.target as HTMLInputElement).value;
    this.selectedVoteCount.set(value ? +value : null); 
  }

  setIncludeAdult(){
    this.includeAdult = !this.includeAdult;
  }

  categoryType(value: string): string {
    if (this.mediaType() === 'movie') {
      switch (value) {
        case 'popular':     return 'Películas populares';
        case 'top_rated':   return 'Películas mejor valoradas';
        case 'upcoming':    return 'Próximas películas';
        case 'now_playing': return 'Películas en cines';
        default: return 'No disponible';
      }
    } else {
      switch (value) {
        case 'popular':      return 'Series populares';
        case 'top_rated':    return 'Series mejor valoradas';
        case 'on_the_air':   return 'Series en emisión';
        case 'airing_today': return 'Series que se emiten hoy';
        default: return 'No disponible';
      }
    }
  }

  getGenreName(id: number): string {
    const genre = this.genreList().find((g:any) => g.id === id);
    if (!genre) return 'Desconocido';
    return this.getGenre(genre.name);
  }

  getGenre(genre:any){
    
    switch (genre) {
      case 'Sci-Fi & Fantasy':
        return 'Ciencia Ficción y Fantasia';
      case 'Action & Adventure':
        return 'accion y aventura';
      case 'Kids':
        return 'Infantil';
      case 'News':
        return 'Noticias';
      case 'Talk':
        return 'Talk Show';
      case 'Reality':
        return 'Reality Show';
      case 'War & Politics':
        return 'Guerra y política';
      case 'Soap':
        return 'Telenovela';
      default:
        return genre;
    }
  }
}
