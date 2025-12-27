import { TestBed } from '@angular/core/testing';

import { MasterregisterService } from './masterregister.service';

describe('MasterregisterService', () => {
  let service: MasterregisterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MasterregisterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
