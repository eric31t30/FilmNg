import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RootSkeleton } from './root-skeleton';

describe('RootSkeleton', () => {
  let component: RootSkeleton;
  let fixture: ComponentFixture<RootSkeleton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RootSkeleton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RootSkeleton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
