
import { Menu } from './types';

export const MOCK_MENU: Menu[] = [
  { id_menu: 1, nama_menu: 'Nasi Goreng Special', harga: 35000, kategori: 'Makanan' },
  { id_menu: 2, nama_menu: 'Mie Goreng Seafood', harga: 38000, kategori: 'Makanan' },
  { id_menu: 3, nama_menu: 'Sate Ayam (10 Tusuk)', harga: 45000, kategori: 'Makanan' },
  { id_menu: 4, nama_menu: 'Es Teh Manis', harga: 8000, kategori: 'Minuman' },
  { id_menu: 5, nama_menu: 'Jus Alpukat', harga: 18000, kategori: 'Minuman' },
  { id_menu: 6, nama_menu: 'Kopi Susu Gula Aren', harga: 22000, kategori: 'Minuman' },
  { id_menu: 7, nama_menu: 'Pisang Bakar Coklat', harga: 20000, kategori: 'Snack' },
];

export const PAYMENT_METHODS = ['Cash', 'Debit Card', 'Credit Card', 'QRIS', 'Gopay/OVO'];
