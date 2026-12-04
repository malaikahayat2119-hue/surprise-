export interface SweetMessage {
  id: string;
  headline: string;
  body: string;
  note: string;
}

export interface PhotoMemory {
  id: string;
  imageUrl: string;
  caption: string;
  dateLabel: string;
  tilt: number;
}

export interface ScrapbookMoment {
  id: string;
  title: string;
  dateLabel: string;
  location: string;
  note: string;
  tapeTone: 'blush' | 'rose' | 'cream';
  tilt: number;
}

export interface SurpriseContent {
  siteTitle: string;
  welcomeGreeting: string;
  welcomeSubtitle: string;
  welcomeButtonLabel: string;
  messages: SweetMessage[];
  photos: PhotoMemory[];
  moments: ScrapbookMoment[];
  letterSalutation: string;
  letterParagraphs: string[];
  letterClosing: string;
  letterSignature: string;
  finalHeartLine: string;
  customAudioDataUrl: string | null;
  customAudioName: string | null;
}
