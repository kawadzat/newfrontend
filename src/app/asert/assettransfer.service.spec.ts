import { TestBed } from '@angular/core/testing';

import { AssettransferService } from './assettransfer.service';

describe('AssettransferService', () => {
  let service: AssettransferService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AssettransferService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
