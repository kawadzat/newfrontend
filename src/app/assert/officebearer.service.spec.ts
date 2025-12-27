import { TestBed } from '@angular/core/testing';

import { OfficebearerService } from './officebearer.service';

describe('OfficebearerService', () => {
  let service: OfficebearerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OfficebearerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
