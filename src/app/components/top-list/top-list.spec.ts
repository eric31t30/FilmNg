import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopList } from './top-list';

describe('TopList', () => {
  let component: TopList;
  let fixture: ComponentFixture<TopList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
