import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { mapCrew } from '../../../shared/utils/map-crew';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-cast-model',
  imports: [RouterModule, TranslateModule],
  templateUrl: './cast-model.html',
  styleUrl: './cast-model.scss'
})
export class CastModel{
  @Input() castData: any;
  @Input() crewData: any;
  @Input() crewLength!: number;

  mapDepartment(department: string) {
    return mapCrew(department);
  }

}

// mapDepartment(department: string): string {
//   switch (department) {
//     case 'Acting': return 'Actuación';
//     case 'Directing': return 'Dirección';
//     case 'Writing': return 'Guion';
//     case 'Production': return 'Producción';
//     case 'Editing': return 'Edición';
//     case 'Sound': return 'Sonido';
//     case 'Camera': return 'Cámara';
//     case 'Art': return 'Arte';
//     case 'Costume & Make-Up': return 'Vestuario y Maquillaje';
//     case 'Crew': return 'Equipo Técnico';
//     case 'Visual Effects': return 'Efectos Visuales';
//     case 'Lighting': return 'Iluminación';
//     default: return department;
//   }
// }