import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { visiterGuard } from './visiter.guard';

describe('visiterGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => visiterGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
