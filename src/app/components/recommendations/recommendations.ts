import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-recommendations',
  imports: [ RouterModule, TranslateModule],
  templateUrl: './recommendations.html',
  styleUrl: './recommendations.scss'
})
export class Recommendations{

}
