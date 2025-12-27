import { TestBed } from '@angular/core/testing';

import { OfficebService } from './officeb.service';

describe('OfficebService', () => {
  let service: OfficebService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OfficebService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
