import { TestBed } from '@angular/core/testing';

import { ResourcesManagementService } from './resources-management.service';

describe('ResourcesManagementService', () => {
  let service: ResourcesManagementService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ResourcesManagementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
