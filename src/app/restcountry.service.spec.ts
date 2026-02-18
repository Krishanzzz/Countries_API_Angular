import { TestBed } from '@angular/core/testing';

import { RestcountryService } from './restcountry.service';

describe('RestcountryService', () => {
  let service: RestcountryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RestcountryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
