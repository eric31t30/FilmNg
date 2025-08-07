import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieShowcase } from './movie-showcase';

describe('MovieShowcase', () => {
  let component: MovieShowcase;
  let fixture: ComponentFixture<MovieShowcase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieShowcase]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieShowcase);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
