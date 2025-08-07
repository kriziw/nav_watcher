export interface AuctionItem {
  id: number;
  title: string;
  value?: string;
  min_bid?: string;
  description?: string;
  link: string;
  keywords?: string;
  section?: string;
  found_at: string;
}

export interface ErrorLog {
  id: number;
  message: string;
  context?: string;
  created_at: string;
}

export interface Setting {
  key: string;
  value: string;
}