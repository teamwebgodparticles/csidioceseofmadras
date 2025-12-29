import { TestBed } from '@angular/core/testing';

import { ChurchesService } from './churches.service';

describe('ChurchesService', () => {
  let service: ChurchesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChurchesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
