import { Component } from '@angular/core';
import { CampaignInfoComponent } from './modules/campaign-info/campaign-info';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CampaignInfoComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {}
