
import React, { useState, useMemo } from 'react';
import { MOCK_MENU, PAYMENT_METHODS } from './constants';
import { Menu, ReceiptItem, FullReceipt } from './types';
import Receipt from './components/Receipt';

const App: React.FC = () => {
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [generatedReceipt, setGeneratedReceipt] = useState<FullReceipt | null>(null);

  const totalAmount = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const item = MOCK_MENU.find(m => m.id_menu === Number(id));
      // Fix: cast qty to number to ensure it can be used in arithmetic operations
      const quantity = Number(qty);
      return sum + (item ? item.harga * quantity : 0);
    }, 0);
  }, [cart]);

  const addToCart = (menuId: number) => {
    setCart(prev => ({
      ...prev,
      [menuId]: (prev[menuId] || 0) + 1
    }));
  };

  const removeFromCart = (menuId: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[menuId] > 1) {
        newCart[menuId] -= 1;
      } else {
        delete newCart[menuId];
      }
      return newCart;
    });
  };

  const handleCheckout = async () => {
    if (totalAmount === 0) return;
    
    setIsProcessing(true);
    // Simulate DB interaction delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const receipt: FullReceipt = {
      pembayaran: {
        id_transaksi: Math.floor(Math.random() * 900000) + 100000,
        metode_pembayaran: paymentMethod,
        total_bayar: totalAmount,
        tanggal: new Date().toISOString(),
      },
      items: Object.entries(cart).map(([id, qty], index) => {
        const menu = MOCK_MENU.find(m => m.id_menu === Number(id))!;
        // Fix: explicitly convert qty to number to satisfy ReceiptItem type requirement
        const quantity = Number(qty);
        return {
          id_pesanan: index + 100,
          id_transaksi: 0, // Linked after creation
          id_menu: menu.id_menu,
          qty: quantity,
          total_harga: menu.harga * quantity,
          status: 'Paid',
          created_at: new Date().toISOString(),
          menu_details: menu
        };
      })
    };

    setGeneratedReceipt(receipt);
    setIsProcessing(false);
  };

  const resetOrder = () => {
    setCart({});
    setGeneratedReceipt(null);
  };

  if (generatedReceipt) {
    return (
      <div className="min-h-screen p-6 md:p-12 flex flex-col items-center">
        <div className="no-print w-full max-w-md flex justify-between items-center mb-8">
            <button 
                onClick={resetOrder}
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
                ← New Order
            </button>
            <button 
                onClick={() => window.print()}
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold transition-all shadow-lg"
            >
                Print Receipt
            </button>
        </div>
        
        <div className="w-full">
            <Receipt receipt={generatedReceipt} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-0">
      {/* Menu Section */}
      <div className="lg:col-span-8 p-6 md:p-8">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Panonjnana</h1>
            <p className="text-gray-400">pilih menu</p>
          </div>
          <div className="hidden md:block">
            <div className="bg-gray-800 px-4 py-2 rounded-full border border-gray-700 text-sm">
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {MOCK_MENU.map((item) => (
            <div 
              key={item.id_menu}
              onClick={() => addToCart(item.id_menu)}
              className="group bg-[#1a1d23] border border-gray-800 p-6 rounded-2xl cursor-pointer hover:border-blue-500 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-3">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 group-hover:text-blue-400 transition-colors">
                  {item.kategori}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-blue-300 transition-colors">{item.nama_menu}</h3>
              <p className="text-blue-400 font-bold">Rp {item.harga.toLocaleString()}</p>
              
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs text-gray-500">Tap to add</span>
                </div>
                {cart[item.id_menu] && (
                    <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {cart[item.id_menu]}x
                    </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Section */}
      <div className="lg:col-span-4 bg-[#16191f] border-l border-gray-800 flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-gray-800">
            <h2 className="text-xl font-bold flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Current Order
            </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {Object.keys(cart).length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                <div className="w-16 h-16 bg-gray-800/50 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <p>No items in cart</p>
            </div>
          ) : (
            Object.entries(cart).map(([id, qty]) => {
              const item = MOCK_MENU.find(m => m.id_menu === Number(id))!;
              return (
                <div key={id} className="bg-gray-800/30 rounded-xl p-4 border border-gray-800/50 flex justify-between items-center animate-in fade-in slide-in-from-right-4">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-gray-200">{item.nama_menu}</h4>
                    <p className="text-xs text-gray-500">Rp {item.harga.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                        onClick={() => removeFromCart(item.id_menu)}
                        className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-red-900/40 text-gray-400 hover:text-red-400 transition-colors"
                    >
                      -
                    </button>
                    <span className="w-4 text-center text-sm font-bold">{qty}</span>
                    <button 
                        onClick={() => addToCart(item.id_menu)}
                        className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-blue-900/40 text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-6 bg-[#0f1115] border-t border-gray-800 space-y-6">
          <div className="space-y-4">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Payment Method</label>
            <div className="grid grid-cols-2 gap-2">
                {PAYMENT_METHODS.map(method => (
                    <button
                        key={method}
                        onClick={() => setPaymentMethod(method)}
                        className={`text-xs py-2 px-3 rounded-lg border transition-all ${
                            paymentMethod === method 
                            ? 'bg-blue-600/10 border-blue-600 text-blue-400' 
                            : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500'
                        }`}
                    >
                        {method}
                    </button>
                ))}
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 space-y-2">
            <div className="flex justify-between text-gray-400 text-sm">
                <span>Subtotal</span>
                <span>Rp {totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-white text-xl font-bold mt-2">
                <span>Total</span>
                <span className="text-blue-400">Rp {(totalAmount * 1.1).toLocaleString()}</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={Object.keys(cart).length === 0 || isProcessing}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-xl transition-all ${
                Object.keys(cart).length === 0 || isProcessing
                ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-500 text-white active:scale-[0.98]'
            }`}
          >
            {isProcessing ? (
                <div className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                </div>
            ) : 'Place Order & Print'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
