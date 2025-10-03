import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeasonModel } from './season-model';

describe('SeasonModel', () => {
  let component: SeasonModel;
  let fixture: ComponentFixture<SeasonModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeasonModel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeasonModel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
