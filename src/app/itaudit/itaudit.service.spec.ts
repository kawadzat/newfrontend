import { TestBed } from '@angular/core/testing';

import { ItauditService } from './itaudit.service';

describe('ItauditService', () => {
  let service: ItauditService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ItauditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
