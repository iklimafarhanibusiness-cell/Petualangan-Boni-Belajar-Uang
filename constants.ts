
import { Item } from './types';

export const SHOP_ITEMS: Item[] = [
  { id: '1', name: 'Wortel Sehat', price: 5, type: 'need', description: 'Makanan sehat untuk energi Boni!', icon: '🥕' },
  { id: '2', name: 'Topi Hangat', price: 10, type: 'need', description: 'Biar Boni tidak kedinginan saat hujan.', icon: '🎩' },
  { id: '3', name: 'Mainan Robot', price: 15, type: 'want', description: 'Mainan keren, tapi mahal sekali!', icon: '🤖' },
  { id: '4', name: 'Kacamata Keren', price: 8, type: 'want', description: 'Biar gaya di depan teman-teman.', icon: '🕶️' },
  { id: '5', name: 'Buku Cerita', price: 7, type: 'need', description: 'Bagus untuk belajar membaca.', icon: '📚' },
  { id: '6', name: 'Permen Manis', price: 3, type: 'want', description: 'Enak, tapi jangan banyak-banyak ya!', icon: '🍭' },
];

export const TARGET_GOAL = 30; // Biaya untuk Pesta Kebun Besar
