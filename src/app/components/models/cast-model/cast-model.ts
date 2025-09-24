import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cast-model',
  imports: [RouterModule],
  templateUrl: './cast-model.html',
  styleUrl: './cast-model.scss'
})
export class CastModel{
  @Input() castData: any;
  @Input() crewData: any;
  @Input() crewLength!: number;
}
