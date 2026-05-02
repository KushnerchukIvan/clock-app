import { TestBed } from '@angular/core/testing';

import { GlobalTimeService } from './global-time-service';

describe('GlobalTimeService', () => {
  let service: GlobalTimeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GlobalTimeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
