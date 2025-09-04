import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieDetailPlaceholder } from './movie-detail-placeholder';

describe('MovieDetailPlaceholder', () => {
  let component: MovieDetailPlaceholder;
  let fixture: ComponentFixture<MovieDetailPlaceholder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieDetailPlaceholder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieDetailPlaceholder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
