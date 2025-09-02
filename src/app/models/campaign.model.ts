export interface Campaign {
  name: string;
  description?: string;
  fromDate: string; // ISO yyyy-mm-dd
  toDate: string;   // ISO yyyy-mm-dd
}
