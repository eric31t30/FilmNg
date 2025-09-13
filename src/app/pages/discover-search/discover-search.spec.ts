import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiscoverSearch } from './discover-search';

describe('DiscoverSearch', () => {
  let component: DiscoverSearch;
  let fixture: ComponentFixture<DiscoverSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiscoverSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiscoverSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
