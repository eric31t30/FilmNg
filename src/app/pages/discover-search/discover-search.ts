import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { MatIcon } from '@angular/material/icon';
import { MatExpansionModule, MatExpansionPanel, } from '@angular/material/expansion';
import { MatSliderModule } from '@angular/material/slider';

import { PaginatedList } from '../../components/paginated-list/paginated-list';
import { SkeletonList } from '../../shared/skeleton-list/skeleton-list';
import { PlaceholderNoContent } from '../../shared/placeholder-no-content/placeholder-no-content';

import { GenreMapService } from '../../core/services/genre-map';

import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-discover-search',
  imports: [PaginatedList, MatIcon, MatExpansionModule, MatSliderModule, SkeletonList, PlaceholderNoContent,TranslateModule],
  templateUrl: './discover-search.html',
  styleUrl: './discover-search.scss'
})
export class DiscoverSearch implements OnInit{

  route = inject(ActivatedRoute)
  router = inject(Router)
  genreMap = inject(GenreMapService)
  translate = inject(TranslateService)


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
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.POPULAR_DESC'), value: 'popularity.desc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.POPULAR_ASC'),  value: 'popularity.asc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.RELEASE_DESC'), value: 'release_date.desc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.RELEASE_ASC'),  value: 'release_date.asc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.RATING_DESC'),  value: 'vote_average.desc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.RATING_ASC'),   value: 'vote_average.asc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.TITLE_ASC'),    value: 'original_title.asc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.TITLE_DESC'),   value: 'original_title.desc' }
      ];
    } else {
      return [
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.POPULAR_DESC'), value: 'popularity.desc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.POPULAR_ASC'),  value: 'popularity.asc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.RELEASE_DESC'), value: 'first_air_date.desc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.RELEASE_ASC'),  value: 'first_air_date.asc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.RATING_DESC'),  value: 'vote_average.desc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.RATING_ASC'),   value: 'vote_average.asc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.NAME_ASC'),     value: 'name.asc' },
        { label: this.translate.instant('DISCOVER.SORT_SECTION.OPTIONS.NAME_DESC'),    value: 'name.desc' }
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
    const type = this.mediaType() === 'movie' ? 'MOVIE_CATEGORIES' : 'TV_CATEGORIES';
    const key = `DISCOVER.${type}.${value}`;

    const exists = this.translate.instant(key);
    if (exists && exists !== key) {
      return exists;
    } else {
      return this.translate.instant(`DISCOVER.${type}.default`);
    }
  }

  getGenreName(id: number): string {
    const genre = this.genreList().find((g:any) => g.id === id);
    if (!genre) return 'Desconocido';
    return this.getMappedGenre(genre.name);
  }

  getMappedGenre(genre: string){
    return this.genreMap.getGenreName(genre);
  }
}
