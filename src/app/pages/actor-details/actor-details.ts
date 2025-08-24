import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';

import { MovieList } from '../../components/movie-list/movie-list';
import { Placeholder } from '../../shared/placeholder/placeholder';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-actor-details',
  imports: [Placeholder, DatePipe, MatIcon, MovieList, CommonModule, RouterModule],
  templateUrl: './actor-details.html',
  styleUrl: './actor-details.scss'
})
export class ActorDetails implements OnInit{

  route = inject(ActivatedRoute)

  actor = signal<any | null>(null);
  actorMovies = signal<any | null>(null);
  
  showAllBiography = false;
  actorAge: number|null = 0;

  allMovies = signal<any | null>(null);
  count:number = 1;
  groupedMovies = signal<{ year: string; films: any[] }[]>([]);

  loading = signal(true);


  ngOnInit(): void {

    this.loading.set(true);

    this.actor.set(this.route.snapshot.data['actorData']);

    this.route.data.subscribe((data:any) => {

      const actorInfo = data['actorData'].actor
      const actorFilms = data['actorData'].movies
        

      setTimeout(() => {
        this.actor.set(actorInfo);
        this.actorMovies.set(actorFilms);
        this.allMovies.set(data['actorData'].cast)    
        console.log(this.actor());
        

        this.groupedMovies.set(this.groupMoviesByYear(this.allMovies()));
        
        this.actorAge = this.getAge(this.actor().birthday, this.actor().deathday);

        this.loading.set(false);
      }, 400);
    });
    
  } 

  showAllMovies(quantity: number){
    return this.allMovies().slice(0, quantity)
  }

  get cutBiography(): string {
    const bio = this.actor()?.biography || '';
    return bio.length > 200 ? bio.substring(0, 200) + '...' : bio;
  }

  getAge(birthday: string | null, deathday: string | null = null): number | null {
    if (!birthday) return null;

    const birthDate = new Date(birthday);
    const endDate = deathday ? new Date(deathday) : new Date();

    let age = endDate.getFullYear() - birthDate.getFullYear();
    const m = endDate.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && endDate.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }
  

  mapGender(gender: number): string{
    switch(gender){
      case 1 : return 'Femenino';
      case 2 : return 'Masculino';
      case 3 : return 'No binario';
      default : return 'Desconocido'
    }
  }

  rateClass(vote: number): string {
    const rate = vote * 10;
    if (rate <= 40) return 'bad';
    if (rate <= 70) return 'medium';
    return 'good';
  }

  private groupMoviesByYear(movies: any[]): { year: string; films: any[] }[] {
    const grouped: { [key: string]: any[] } = {};

    movies.forEach(movie => {
      const year = movie.release_date
        ? new Date(movie.release_date).getFullYear().toString()
        : 'Sin fecha';
      if (!grouped[year]) grouped[year] = [];
      grouped[year].push(movie);
    });

    return Object.keys(grouped)
    .sort((a, b) => Number(b) - Number(a))
    .map(year => ({
      year,
      films: grouped[year]
    }));
  }

  mapDepartment(department: string): string {
    switch (department) {
      case 'Acting': return 'Actor/Actriz';
      case 'Directing': return 'Director/a';
      case 'Writing': return 'Guionista';
      case 'Production': return 'Producción';
      case 'Editing': return 'Editor/a';
      case 'Sound': return 'Sonido';
      case 'Camera': return 'Cámara';
      case 'Art': return 'Arte';
      case 'Costume & Make-Up': return 'Vestuario y maquillaje';
      case 'Crew': return 'Equipo técnico';
      case 'Visual Effects': return 'Efectos visuales';
      case 'Lighting': return 'Iluminación';
      default: return department;
    }
  }
  
}
