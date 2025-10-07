import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-root-skeleton',
  standalone: true,
  imports: [],
  templateUrl: './root-skeleton.html',
  styleUrl: './root-skeleton.scss'
})
export class RootSkeleton {
  getRange(n: number) {
    return Array.from({ length: n });
  }
}
