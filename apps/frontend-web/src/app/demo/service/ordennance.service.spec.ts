import { TestBed } from '@angular/core/testing';

import { OrdennanceService } from './ordennance.service';

describe('OrdennanceService', () => {
  let service: OrdennanceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrdennanceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
