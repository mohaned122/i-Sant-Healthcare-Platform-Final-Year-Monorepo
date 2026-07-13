import { TestBed } from '@angular/core/testing';

import { HistoriqueMedicalService } from './historique-medical.service';

describe('HistoriqueMedicalService', () => {
  let service: HistoriqueMedicalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HistoriqueMedicalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
