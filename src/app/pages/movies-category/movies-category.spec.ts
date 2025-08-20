import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoviesCategory } from './movies-category';

describe('MoviesCategory', () => {
  let component: MoviesCategory;
  let fixture: ComponentFixture<MoviesCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoviesCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoviesCategory);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
