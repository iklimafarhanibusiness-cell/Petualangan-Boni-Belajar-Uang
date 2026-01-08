
export enum GameState {
  INTRO = 'INTRO',
  MAP = 'MAP',
  WORK = 'WORK',
  SHOP = 'SHOP',
  DASHBOARD = 'DASHBOARD',
  GOAL_MET = 'GOAL_MET'
}

export enum AdventureLevel {
  START = 0,         // Baru mulai, harus kerja
  FIRST_EARN = 1,    // Sudah punya koin, harus beli wortel
  CARROT_BOUGHT = 2, // Sudah punya kebutuhan dasar, bebas menabung
  PARTY_READY = 3    // Cukup uang untuk pesta
}

export interface Item {
  id: string;
  name: string;
  price: number;
  type: 'need' | 'want';
  description: string;
  icon: string;
}

export interface Player {
  name: string;
  money: number;
  inventory: Item[];
  totalEarned: number;
  level: AdventureLevel;
}
