import React from "react";
import { FullReceipt } from "../types";

interface ReceiptProps {
  receipt: FullReceipt;
}

const Receipt: React.FC<ReceiptProps> = ({ receipt }) => {
  const { pembayaran, items } = receipt;

  return (
    <div className="bg-white text-black p-8 max-w-sm mx-auto shadow-2xl receipt-font border border-gray-200">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold uppercase tracking-widest">
          panonJanaPOS
        </h2>
        <p className="text-xs">JL. KULINER NO. 123, JAKARTA</p>
        <p className="text-xs">TELP: (021) 555-0123</p>
        <div className="border-b border-dashed border-gray-400 my-4"></div>
      </div>

      <div className="text-xs space-y-1 mb-4">
        <div className="flex justify-between">
          <span>TRX ID:</span>
          <span>#{pembayaran.id_transaksi}</span>
        </div>
        <div className="flex justify-between">
          <span>DATE:</span>
          <span>{new Date(pembayaran.tanggal).toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span>METHOD:</span>
          <span>{pembayaran.metode_pembayaran}</span>
        </div>
      </div>

      <div className="border-b border-dashed border-gray-400 mb-4"></div>

      <div className="text-xs space-y-3 mb-6">
        {items.map((item, idx) => (
          <div key={idx}>
            <div className="flex justify-between font-medium">
              <span>{item.menu_details?.nama_menu || "Unknown Item"}</span>
              <span>Rp {item.total_harga.toLocaleString()}</span>
            </div>
            <div className="text-gray-600">
              {item.qty} x Rp {item.menu_details?.harga.toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-dashed border-gray-400 pt-4 space-y-2">
        <div className="flex justify-between text-sm font-bold">
          <span>TOTAL</span>
          <span>Rp {pembayaran.total_bayar.toLocaleString()}</span>
        </div>
      </div>

      <div className="text-center mt-10 space-y-2">
        <div className="border-b border-dashed border-gray-400 mb-4"></div>
        <p className="text-[10px] uppercase">Thank you for dining with us!</p>
        <div className="flex justify-center mt-4">
          <div className="w-24 h-24 bg-gray-100 flex items-center justify-center border border-gray-300">
          </div>
        </div>
      </div>
    </div>
  );
};

export default Receipt;
