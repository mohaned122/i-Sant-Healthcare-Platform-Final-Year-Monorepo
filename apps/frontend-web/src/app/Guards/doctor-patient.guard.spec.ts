import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { doctorPatientGuard } from './doctor-patient.guard';

describe('doctorPatientGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => doctorPatientGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
