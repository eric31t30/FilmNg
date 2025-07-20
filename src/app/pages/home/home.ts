import { Component, OnInit, signal } from '@angular/core';
import { Banner } from '../../components/banner/banner';
import { inject } from '@angular/core';
import { TmdbService } from '../../core/services/tmdb';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ Banner, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit{

  bannerMovie = signal<any>(null);
  moviesDetails = signal<any[]>([]);


  tmdb = inject(TmdbService)

  ngOnInit(): void {
     
    this.tmdb.getPopularMovies(undefined,['backdrop_path']).subscribe((data:any) => {

      const movies = data.filter((m: any) => m.poster_path);
      const randomIndex = Math.floor(Math.random() * movies.length);
      this.bannerMovie.set(movies[randomIndex]);

      this.moviesDetails.set(data);
      
      console.log(this.bannerMovie());
      
      console.log('Detalles completos:', data);
      console.log(data.map((m: any) => m.title));
      console.log(data.map((m: any) => m.video));
    });
  }
}
