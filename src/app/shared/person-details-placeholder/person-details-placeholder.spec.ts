import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonDetailsPlaceholder } from './person-details-placeholder';

describe('PersonDetailsPlaceholder', () => {
  let component: PersonDetailsPlaceholder;
  let fixture: ComponentFixture<PersonDetailsPlaceholder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonDetailsPlaceholder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonDetailsPlaceholder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
