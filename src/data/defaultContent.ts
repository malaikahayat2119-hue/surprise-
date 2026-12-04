import { SurpriseContent } from '../types/content';

export const STORAGE_KEY = 'little_piece_of_heart_content_v1';

export const DEFAULT_CONTENT: SurpriseContent = {
  siteTitle: 'A Little Piece of My Heart',
  welcomeGreeting: 'Hey, Someone Special!',
  welcomeSubtitle: 'I made something special for you...',
  welcomeButtonLabel: 'Open Your Surprise',
  messages: [
    {
      id: 'msg-1',
      headline: 'Every ordinary day feels softer with you in it.',
      body: 'From the quiet mornings when the light is still pale pink to the late-night laughs we never want to end, you turn the simplest hours into my favorite memories.',
      note: 'Chapter I · Gentle Beginnings',
    },
    {
      id: 'msg-2',
      headline: 'You are my calmest place and my brightest adventure.',
      body: 'Somehow you know how to make me smile before I even finish a sentence. Being beside you feels like coming home after a long day, wrapped in warmth.',
      note: 'Chapter II · Favorite Feeling',
    },
    {
      id: 'msg-3',
      headline: 'I notice all the little things you do.',
      body: 'The way your eyes light up when you talk about something you love, your kindness when nobody is watching, and the quiet patience you bring into my life every single day.',
      note: 'Chapter III · Little Things',
    },
    {
      id: 'msg-4',
      headline: 'Thank you for being wonderfully, effortlessly you.',
      body: 'No matter how busy the world gets or how fast the seasons turn, my favorite story will always be the one we are writing together, one page at a time.',
      note: 'Chapter IV · Always Us',
    },
  ],
  photos: [
    {
      id: 'photo-1',
      imageUrl: '/src/assets/images/memory_sunset_walk_1796412978812.jpg',
      caption: 'Walking under pink blossoms, wishing the path never ended.',
      dateLabel: 'Spring Evening',
      tilt: -2.2,
    },
    {
      id: 'photo-2',
      imageUrl: '/src/assets/images/memory_coffee_morning_1796412981164.jpg',
      caption: 'Slow Sunday lattes, warm sunlight, and endless conversation.',
      dateLabel: 'Sunday Morning',
      tilt: 1.8,
    },
    {
      id: 'photo-3',
      imageUrl: '/src/assets/images/memory_bouquet_roses_1796412981824.jpg',
      caption: 'Blush roses that reminded me of your smile.',
      dateLabel: 'Just Because',
      tilt: -1.4,
    },
    {
      id: 'photo-4',
      imageUrl: '/src/assets/images/memory_stargazing_picnic_1796412982169.jpg',
      caption: 'Fairy lights, warm tea, and laughing until the stars came out.',
      dateLabel: 'Twilight Picnic',
      tilt: 2.3,
    },
  ],
  moments: [
    {
      id: 'moment-1',
      title: 'The First Time Time Stood Still',
      dateLabel: 'Memory 01',
      location: 'Under the Cherry Trees',
      note: 'I still remember how easy it felt to talk to you, as if we had known each other for years. Even now, thinking back to that evening makes my heart feel warm.',
      tapeTone: 'blush',
      tilt: -1.1,
    },
    {
      id: 'moment-2',
      title: 'Our Quiet Coffee Ritual',
      dateLabel: 'Memory 02',
      location: 'Corner Window Table',
      note: 'Two warm cups, soft morning light across the linen table, and the way you always save the best pastry bite without even asking. Little kindnesses mean everything.',
      tapeTone: 'cream',
      tilt: 1.2,
    },
    {
      id: 'moment-3',
      title: 'Laughing Under String Lights',
      dateLabel: 'Memory 03',
      location: 'Meadow at Dusk',
      note: 'When the sky turned pastel lavender and the wind got cool, sharing that blanket felt like having our own tiny universe far away from all the noise.',
      tapeTone: 'rose',
      tilt: -0.8,
    },
    {
      id: 'moment-4',
      title: 'A Promise for Tomorrow',
      dateLabel: 'Memory 04',
      location: 'Wherever We Go Next',
      note: 'Here is to more spontaneous walks, handwritten notes tucked inside coat pockets, shared playlists, and a hundred more quiet mornings together.',
      tapeTone: 'blush',
      tilt: 0.9,
    },
  ],
  letterSalutation: 'Dearest You,',
  letterParagraphs: [
    'I wanted to build a quiet little corner on the internet that belongs only to us—something soft, warm, and honest, just like the way you make my life feel every single day.',
    'Whenever life gets loud or tiring, I hope you come back here and remember how deeply appreciated, cherished, and adored you are. Every smile you share, every gentle word, and every moment we spend together means more to me than I can ever neatly put into words.',
    'Thank you for being my favorite person to laugh with, dream with, and simply sit beside in comfortable silence. No matter what tomorrow brings, I am endlessly grateful that our paths crossed.',
  ],
  letterClosing: 'With all my heart, always,',
  letterSignature: 'Yours Forever',
  finalHeartLine: 'You are special to me.',
  customAudioDataUrl: null,
  customAudioName: null,
};

export function loadSurpriseContent(): SurpriseContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const parsed = JSON.parse(raw) as Partial<SurpriseContent>;
    return {
      ...DEFAULT_CONTENT,
      ...parsed,
      messages:
        Array.isArray(parsed.messages) && parsed.messages.length > 0
          ? parsed.messages
          : DEFAULT_CONTENT.messages,
      photos: (() => {
        if (!Array.isArray(parsed.photos) || parsed.photos.length === 0) {
          return DEFAULT_CONTENT.photos;
        }
        const filtered = parsed.photos.filter(
          (p) =>
            p.imageUrl !==
            '/src/assets/images/memory_rainy_window_1796412981938.jpg'
        );
        return filtered.length > 0 ? filtered : DEFAULT_CONTENT.photos;
      })(),
      moments:
        Array.isArray(parsed.moments) && parsed.moments.length > 0
          ? parsed.moments
          : DEFAULT_CONTENT.moments,
      letterParagraphs:
        Array.isArray(parsed.letterParagraphs) && parsed.letterParagraphs.length > 0
          ? parsed.letterParagraphs
          : DEFAULT_CONTENT.letterParagraphs,
    };
  } catch {
    return DEFAULT_CONTENT;
  }
}

export function saveSurpriseContent(content: SurpriseContent): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    return true;
  } catch {
    return false;
  }
}

export function resetSurpriseContent(): SurpriseContent {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CONTENT;
}

export function resizeImageFileToDataUrl(file: File, maxDimension = 1100): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}
