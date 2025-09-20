import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class Gallery implements OnInit {

  route = inject(ActivatedRoute)


  ngOnInit(): void {
    this.route.data.subscribe(({ data }) => {
      console.log(data);
      
    });
  }
}
