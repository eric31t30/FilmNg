import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './placeholder.html',
  styleUrls: ['./placeholder.scss'],
})
export class Placeholder {
  @Input() type:'poster' | 'backdrop' = 'poster';
  @Input() message: string = '';
  @Input() icon: string = '';
}
