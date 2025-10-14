import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { MatIcon } from '@angular/material/icon';

import { RouterModule } from '@angular/router';

import { ImagesModel } from '../../components/models/images-model/images-model';
import { CastModel } from '../../components/models/cast-model/cast-model';
import { SeasonModel } from '../../components/models/season-model/season-model';

import { PlaceholderNoContent } from '../../shared/placeholder-no-content/placeholder-no-content';

import { TranslateModule } from '@ngx-translate/core';


export interface Crew {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, ImagesModel, CastModel, SeasonModel, MatIcon, RouterModule, PlaceholderNoContent, TranslateModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class Gallery implements OnInit {

  route = inject(ActivatedRoute);
  router = inject(Router);
  location = inject(Location)

  media = signal<any | null>(null);
  collection = signal<any | null>(null);
  season = signal<any | null>(null);

  cast = signal<any[]>([]);

  organizedCrew = signal<Record<string, Crew[]>>({});
  crew = computed(() => {
    return Object.entries(this.organizedCrew());
  });
  crewLength = signal<number>(0)

  selectedTab = signal<'posters' | 'backdrops'>('posters');
  mode = signal<'images' | 'cast' | 'season'>('images');
  

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      const res = data['data'];
      
      this.media.set(res.details);
      this.collection.set(res.images);
      this.season.set(res.season);

      console.log(this.season());
      console.log(this.media());

      this.cast.set(res.details.credits.cast);
      this.organizedCrew.set(this.groupCrewByDepartment(res.details.credits.crew));
      this.crewLength.set(res.details.credits.crew.length);
    });

    this.route.paramMap.subscribe(params => {
      const type = params.get('type') as 'images' | 'cast';
      this.mode.set(type ?? 'images');
    });

  }

  //images

  changeTab(tab: 'posters' | 'backdrops') {
    this.selectedTab.set(tab);
  }

  currentImages = computed(() => {
    const col = this.collection();
    return col ? col[this.selectedTab()] : [];
  });

  //cast

  groupCrewByDepartment(crew: any[]): Record<string, any[]> {
    return crew.reduce((acc, member) => {
      const dept = member.department;
      if (!acc[dept]) {
        acc[dept] = [];
      }   
      acc[dept].push(member);
      return acc;
    }, {} as Record<string, any[]>);
  }

  goBack() {
    if (window.history.length > 1) {
      this.location.back();
    } else {
      this.router.navigate(['/home']);
    }
  }

}
