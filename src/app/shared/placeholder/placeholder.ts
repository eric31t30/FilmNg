import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [],
  templateUrl: './placeholder.html',
  styleUrls: ['./placeholder.scss'],
})
export class Placeholder {
  @Input() message: string = '';
  @Input() icon: string = '';
}
