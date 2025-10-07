import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-placeholder-no-content',
  imports: [],
  templateUrl: './placeholder-no-content.html',
  styleUrl: './placeholder-no-content.scss'
})
export class PlaceholderNoContent {
  @Input() message = 'No se han encontrado resultados'
}
