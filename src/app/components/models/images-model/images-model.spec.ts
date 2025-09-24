import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImagesModel } from './images-model';

describe('ImagesModel', () => {
  let component: ImagesModel;
  let fixture: ComponentFixture<ImagesModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImagesModel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImagesModel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
