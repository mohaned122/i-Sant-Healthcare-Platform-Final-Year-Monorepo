import { TestBed } from '@angular/core/testing';

import { UserGService } from './user-g.service';

describe('UserGService', () => {
  let service: UserGService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserGService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
