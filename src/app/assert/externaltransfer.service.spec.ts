import { TestBed } from '@angular/core/testing';

import { ExternaltransferService } from './externaltransfer.service';

describe('ExternaltransferService', () => {
  let service: ExternaltransferService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExternaltransferService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
