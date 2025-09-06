import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActorDetailPlaceholder } from './actor-detail-placeholder';

describe('ActorDetailPlaceholder', () => {
  let component: ActorDetailPlaceholder;
  let fixture: ComponentFixture<ActorDetailPlaceholder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActorDetailPlaceholder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActorDetailPlaceholder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
