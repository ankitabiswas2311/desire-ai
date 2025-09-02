import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CampaignService {
  private campaignDetails: any;

  constructor() {}

  setCampaignDetails(details: any): void {
    this.campaignDetails = details;
  }

  getCampaignDetails(): any {
    return this.campaignDetails;
  }
}
