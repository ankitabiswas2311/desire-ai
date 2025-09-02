import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CampaignInfoComponent } from './campaign-info';
import { CampaignService } from 'C:/Users/anki2/OneDrive/Desktop/desire-ai/src/app/services/campaign.service'; // ✅ correct path

describe('CampaignInfoComponent', () => {
  let component: CampaignInfoComponent;
  let fixture: ComponentFixture<CampaignInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampaignInfoComponent],
      providers: [CampaignService], // ✅ service provided
    }).compileComponents();

    fixture = TestBed.createComponent(CampaignInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
