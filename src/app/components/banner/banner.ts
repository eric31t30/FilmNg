import { CommonModule } from '@angular/common';
import { Component, Input} from '@angular/core';
import { RuntimeFormatPipe } from '../../core/pipes/runtime-format-pipe';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule, RuntimeFormatPipe, MatIconModule],
  templateUrl: './banner.html',
  styleUrls: ['./banner.scss']
})
export class Banner{

  @Input() bannerMovie!: any;

}


