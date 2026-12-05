export interface PasteCreateResponse {
  id: string;
  url: string;
}

export interface PasteView {
  id: string;
  content: string;
  createdAt: string;
  expiresAt: string | null;
  viewCount: number;
  maxViews: number | null;
  remainingViews: number | null;
}
