import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaSynopsis } from './media-synopsis';

describe('MediaSynopsis', () => {
  let component: MediaSynopsis;
  let fixture: ComponentFixture<MediaSynopsis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaSynopsis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaSynopsis);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
