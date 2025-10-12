import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-page-404',
  imports: [RouterModule, MatIcon, TranslateModule],
  templateUrl: './page-404.html',
  styleUrl: './page-404.scss'
})
export class Page404 {

}
