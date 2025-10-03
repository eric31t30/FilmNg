import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaWatch } from './media-watch';

describe('MediaWatch', () => {
  let component: MediaWatch;
  let fixture: ComponentFixture<MediaWatch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaWatch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaWatch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
