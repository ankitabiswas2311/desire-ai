import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-campaign-info',
  templateUrl: './campaign-info.html',
  styleUrls: ['./campaign-info.css']
})
export class CampaignInfoComponent {
  campaignForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.campaignForm = this.fb.group({
      campaignName: ['', Validators.required],
      campaignDescription: [''],
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required]
    });
  }
}
