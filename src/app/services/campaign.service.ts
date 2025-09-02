import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Campaign } from '../models/campaign.model';

@Injectable({ providedIn: 'root' })
export class CampaignService {
  private readonly current$ = new BehaviorSubject<Campaign | null>(null);
  readonly campaign$ = this.current$.asObservable();

  save(campaign: Campaign) {
    this.current$.next(campaign);
    console.log('Saved campaign:', campaign);
    // Hook for API/localStorage goes here if needed later
  }
}
