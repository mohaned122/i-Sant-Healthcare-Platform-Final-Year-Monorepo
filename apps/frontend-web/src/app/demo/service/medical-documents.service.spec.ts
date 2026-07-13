import { TestBed } from '@angular/core/testing';

import { MedicalDocumentsService } from './medical-documents.service';

describe('MedicalDocumentsService', () => {
  let service: MedicalDocumentsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MedicalDocumentsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
