import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

import { Placeholder } from '../../shared/placeholder/placeholder';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-top-list',
  imports: [RouterModule, Placeholder, TranslateModule],
  templateUrl: './top-list.html',
  styleUrl: './top-list.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TopList {

  @Input() details: any[] = []

}
