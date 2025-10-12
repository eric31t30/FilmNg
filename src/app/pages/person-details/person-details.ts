import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';

import { MediaList } from '../../components/media-list/media-list';
import { Placeholder } from '../../shared/placeholder/placeholder';
import { PersonDetailsPlaceholder } from '../../shared/person-details-placeholder/person-details-placeholder';
import { MatIcon } from '@angular/material/icon';
import { PlaceholderNoContent } from '../../shared/placeholder-no-content/placeholder-no-content';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-person-details',
  imports: [Placeholder, DatePipe, MatIcon, MediaList, CommonModule, RouterModule, PersonDetailsPlaceholder, PlaceholderNoContent, TranslateModule],
  templateUrl: './person-details.html',
  styleUrl: './person-details.scss'
})

export class PersonDetails {

  route = inject(ActivatedRoute)

  isActor = signal(true);
  person = signal<any | null>(null);
  personMedia = signal<any | null>(null);
  personSocial = signal<any | null>(null);
  
  showAllBiography = false;
  personAge: number|null = 0;

  allMedia = signal<any | null>(null);
  count:number = 2;
  groupedMedia = signal<{ year: string; works: any[] }[]>([]);

  loading = signal(true);
  topMessage = signal('')

  ngOnInit(): void {

    this.loading.set(true);

    this.person.set(this.route.snapshot.data['personData']);  

    this.route.data.subscribe((data:any) => {

      console.log(data);
      this.isActor.set(data['personData'].isActor);

      const personInfo = data['personData'].person
      const personWorks = data['personData'].topMedia
      const personSocialMedia = [
        data['personData'].social.facebook_id ? { 
          socialWeb: 'https://facebook.com/' + data['personData'].social.facebook_id, 
          icon: '/icons/person-social/facebook.svg' 
        } : null,
        data['personData'].social.instagram_id ? { 
          socialWeb: 'https://instagram.com/' + data['personData'].social.instagram_id, 
          icon: '/icons/person-social/instagram.svg' 
        } : null,
        data['personData'].social.twitter_id ? { 
          socialWeb: 'https://twitter.com/' + data['personData'].social.twitter_id, 
          icon: '/icons/person-social/twitter.svg' 
        } : null,
      ].filter(Boolean); 

      setTimeout(() => {
        this.person.set(personInfo);
        this.personSocial.set(personSocialMedia);
        this.personMedia.set( this.uniqueById(personWorks));
        
        this.allMedia.set(data['personData'].combinedMedia)    
        this.groupedMedia.set(this.groupMediaByYear(this.allMedia()));
        console.log(this.allMedia());
        console.log(this.groupedMedia());
        
        this.personAge = this.getAge(this.person().birthday, this.person().deathday);

        this.loading.set(false);
      }, 400);
    });
  } 

  get cutBiography(): string {
    const bio = this.person()?.biography || '';
    const width = window.innerWidth;

    if (width >= 1024) {
      return bio.length > 500 ? bio.substring(0, 500) + '...' : bio;
    } else if (width >= 768) {
      return bio.length > 350 ? bio.substring(0, 350) + '...' : bio;
    } 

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

  private groupMediaByYear(credits: any[]): { year: string; works: any[] }[] {
    const byId: { [id: number]: any } = {};

    credits.forEach(item => {
      const id = item.id;
      const job = item.job || item.character || 'Sin rol';

      if (!job) return;

      if (!byId[id]) {
        byId[id] = { ...item, jobs: [job] };
      } else {
        if (!byId[id].jobs.includes(job)) {
          byId[id].jobs.push(job);
        }
      }
    });

    const groupedByYear: { [year: string]: any[] } = {};

    Object.values(byId).forEach(item => {
      const date = item.release_date || item.first_air_date;
      const year = date ? new Date(date).getFullYear().toString() : 'Sin fecha';
      if (!groupedByYear[year]) groupedByYear[year] = [];
      groupedByYear[year].push(item);
    });

    const safeDate = (d: any) => d ? new Date(d).getTime() : 0;

    return Object.keys(groupedByYear)
      .sort((a, b) => Number(b) - Number(a))
      .map(year => ({
        year,
        works: groupedByYear[year].sort((a, b) =>
          safeDate(b.release_date || b.first_air_date) - safeDate(a.release_date || a.first_air_date)
        ),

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

  uniqueById = (arr: any[]) => {
    const map = new Map();
    for (const item of arr) {
      if (!map.has(item.id)) {
        map.set(item.id, item);
      }
    }
    return Array.from(map.values());
  };

}
