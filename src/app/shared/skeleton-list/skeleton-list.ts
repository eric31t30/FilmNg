import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skeleton-list',
  imports: [],
  templateUrl: './skeleton-list.html',
  styleUrl: './skeleton-list.scss'
})
export class SkeletonList {

  _count = 0;
  items: number[] = [];

  @Input() set count(value: number) {
    this._count = value;
    this.items = Array.from({ length: value }, (_, i) => i);
  }

  get count() {
    return this._count;
  }
}
