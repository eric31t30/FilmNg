import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaTrailer } from './media-trailer';

describe('MediaTrailer', () => {
  let component: MediaTrailer;
  let fixture: ComponentFixture<MediaTrailer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaTrailer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaTrailer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
