import { TestBed } from '@angular/core/testing';

import { ConsutationService } from './consutation.service';

describe('ConsutationService', () => {
  let service: ConsutationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConsutationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
