import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaSeasons } from './media-seasons';

describe('MediaSeasons', () => {
  let component: MediaSeasons;
  let fixture: ComponentFixture<MediaSeasons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaSeasons]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaSeasons);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
