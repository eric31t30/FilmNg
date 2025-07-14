import { TestBed } from '@angular/core/testing';

import { Tmdp } from './tmdp';

describe('Tmdp', () => {
  let service: Tmdp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Tmdp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
