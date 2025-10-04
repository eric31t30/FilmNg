import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaCast } from './media-cast';

describe('MediaCast', () => {
  let component: MediaCast;
  let fixture: ComponentFixture<MediaCast>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaCast]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaCast);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
