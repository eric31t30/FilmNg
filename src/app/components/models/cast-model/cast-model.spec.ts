import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CastModel } from './cast-model';

describe('CastModel', () => {
  let component: CastModel;
  let fixture: ComponentFixture<CastModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CastModel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CastModel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
