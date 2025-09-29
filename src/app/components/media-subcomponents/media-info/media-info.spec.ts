import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaInfo } from './media-info';

describe('MediaInfo', () => {
  let component: MediaInfo;
  let fixture: ComponentFixture<MediaInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediaInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
