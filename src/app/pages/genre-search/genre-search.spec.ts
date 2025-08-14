import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenreSearch } from './genre-search';

describe('GenreSearch', () => {
  let component: GenreSearch;
  let fixture: ComponentFixture<GenreSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenreSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenreSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
