"use client";

import { useState } from "react";
import api from "../../services/api";

export default function CreateOrder() {
  const [storeId, setStoreId] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [itemId, setItemId] = useState("");
  const [qty, setQty] = useState("");
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const addItem = () => {
    if (Number(itemId) <= 0 || Number(qty) <= 0) {
      setError("INVALID PARAMS: ID/QTY > 0");
      return;
    }

    setItems([...items, { itemId: Number(itemId), qty: Number(qty) }]);
    setItemId("");
    setQty("");
    setError(null);
  };

  const removeItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const createOrder = async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      
      if (!storeId || !totalAmount || items.length === 0) {
        throw new Error("MISSING REQUIRED FIELDS OR ITEMS");
      }

      const payload = {
        storeId: Number(storeId),
        totalAmount: Number(totalAmount),
        items,
      };

      await api.post("/orders", payload);

      setSuccess(true);
      setStoreId("");
      setTotalAmount("");
      setItems([]);
      
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "SYS_ERR: UPLOAD FAILED");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-6 relative">
      {error && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-red-950/80 border border-red-500 text-red-200 px-6 py-3 shadow-[0_0_15px_rgba(239,68,68,0.3)] backdrop-blur-sm flex items-center gap-3">
          <span className="font-mono text-sm uppercase tracking-wide">ERR: {error}</span>
          <button onClick={() => setError(null)} className="ml-4 hover:text-white">&times;</button>
        </div>
      )}

      {success && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-green-950/80 border border-green-500 text-green-200 px-6 py-3 shadow-[0_0_15px_rgba(34,197,94,0.3)] backdrop-blur-sm flex items-center gap-3">
          <span className="font-mono text-sm uppercase tracking-wide">ORDER TRANSMITTED SUCCESSFULLY</span>
        </div>
      )}

      <div className="max-w-2xl mx-auto border border-panel-border bg-panel-bg shadow-2xl relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-secondary"></div>
        
        <div className="p-8">
          <div className="mb-8 border-b border-panel-border pb-4">
            <h1 className="text-3xl text-white font-black uppercase tracking-tight flex items-center gap-3">
              <span className="text-secondary">++</span> Create Order
            </h1>
            <p className="text-gray-400 font-mono text-sm tracking-widest mt-1">MODULE 02 // INPUT_TERMINAL</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-400 font-mono text-xs mb-2 uppercase">Target Store ID</label>
              <input
                type="tel"
                placeholder="e.g. 101"
                value={storeId}
                onChange={(e) => setStoreId(e.target.value)}
                className="bg-background border border-panel-border text-white font-mono p-4 rounded-none w-full focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label className="block text-gray-400 font-mono text-xs mb-2 uppercase">Total Value (₹)</label>
              <input
                type="number"
                placeholder="0.00"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                className="bg-background border border-panel-border text-white font-mono p-4 rounded-none w-full focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div className="border border-dashed border-panel-border p-4 bg-background/50">
              <h2 className="font-bold text-accent font-mono uppercase tracking-widest text-sm mb-4">Payload Items</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4">
                <div className="md:col-span-2">
                  <input
                    type="number"
                    placeholder="ITM_ID"
                    value={itemId}
                    onChange={(e) => setItemId(e.target.value)}
                    className="bg-background border border-panel-border text-white font-mono p-3 w-full focus:outline-none focus:border-gray-500"
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="number"
                    placeholder="QTY"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                    className="bg-background border border-panel-border text-white font-mono p-3 w-full focus:outline-none focus:border-gray-500"
                  />
                </div>
                <button
                  onClick={addItem}
                  className="bg-panel-border hover:bg-white hover:text-black text-gray-300 font-mono text-sm transition-colors border border-transparent"
                >
                  APPEND
                </button>
              </div>

              <div className="space-y-2 mt-4 max-h-40 overflow-y-auto pr-2">
                {items.length === 0 && <p className="text-gray-600 font-mono text-xs">NO ITEMS APPENDED</p>}
                {items.map((item, i) => (
                  <div key={i} className="bg-panel-border/30 border border-panel-border p-3 flex justify-between items-center font-mono text-sm">
                    <span className="text-gray-300">ITM_{item.itemId} <span className="text-gray-500 ml-2">x</span> {item.qty}</span>
                    <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-300 text-xs uppercase">DEL</button>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={createOrder}
              disabled={loading}
              className="bg-accent hover:bg-accent-hover text-black font-black font-mono uppercase tracking-widest w-full py-4 mt-4 transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? "TRANSMITTING..." : "EXECUTE TRANSMISSION"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}