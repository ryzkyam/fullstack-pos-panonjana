
export interface Menu {
  id_menu: number;
  nama_menu: string;
  harga: number;
  kategori: string;
}

export interface Pesanan {
  id_pesanan: number;
  id_transaksi: number;
  id_menu: number;
  qty: number;
  total_harga: number;
  status: string;
  created_at: string;
}

export interface Pembayaran {
  id_transaksi: number;
  metode_pembayaran: string;
  total_bayar: number;
  tanggal: string;
}

export interface ReceiptItem extends Pesanan {
  menu_details?: Menu;
}

export interface FullReceipt {
  pembayaran: Pembayaran;
  items: ReceiptItem[];
}
