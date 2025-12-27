import { TestBed } from '@angular/core/testing';

import { FixedassertService } from './fixedassert.service';

describe('FixedassertService', () => {
  let service: FixedassertService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FixedassertService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
