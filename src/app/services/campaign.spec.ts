import { TestBed } from '@angular/core/testing';
import { CampaignService } from './campaign';

describe('CampaignService', () => {
  let service: CampaignService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set and get campaign details', () => {
    const mockCampaign = {
      name: 'Test Campaign',
      description: 'This is a test campaign',
      fromDate: new Date('2025-01-01'),
      toDate: new Date('2025-01-10')
    };

    service.setCampaignDetails(mockCampaign);
    expect(service.getCampaignDetails()).toEqual(mockCampaign);
  });
});
