import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaceholderNoContent } from './placeholder-no-content';

describe('PlaceholderNoContent', () => {
  let component: PlaceholderNoContent;
  let fixture: ComponentFixture<PlaceholderNoContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaceholderNoContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaceholderNoContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
