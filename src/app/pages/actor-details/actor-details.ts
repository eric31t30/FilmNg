import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { TruncatePipe } from '../../core/pipes/truncate-pipe';

import { MovieList } from '../../components/movie-list/movie-list';
import { Placeholder } from '../../shared/placeholder/placeholder';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-actor-details',
  imports: [Placeholder, DatePipe, MatIcon, MovieList],
  templateUrl: './actor-details.html',
  styleUrl: './actor-details.scss'
})
export class ActorDetails implements OnInit{

  route = inject(ActivatedRoute)

  actor = signal<any | null>(null);
  actorMovies = signal<any | null>(null);
  
  showAllBiography = false;
  actorAge: number|null = 0;

  ngOnInit(): void {

    this.actor.set(this.route.snapshot.data['actorData']);

    this.route.data.subscribe((data:any) => {
      const actorInfo = data['actorData'].actor
      const actorFilms = data['actorData'].movies
      
      this.actor.set(actorInfo);
      this.actorMovies.set(actorFilms);
      console.log('Datos del actor:', this.actor());
      console.log(this.actorMovies());
      
      this.actorAge = this.getAge(this.actor().birthday, this.actor().deathday);

    });
    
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
  
}
