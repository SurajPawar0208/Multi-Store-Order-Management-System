"use client";

import { useState } from "react";
import api from "../../services/api";

export default function CreateOrder() {
  const [storeId, setStoreId] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [itemId, setItemId] = useState("");
  const [qty, setQty] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (Number(itemId) <= 0 || Number(qty) <= 0)
      return alert("Item ID and Quantity must be > 0");

    setItems([...items, { itemId: Number(itemId), qty: Number(qty) }]);
    setItemId("");
    setQty("");
  };

  const createOrder = async () => {
    try {
      const payload = {
        storeId: Number(storeId),
        totalAmount: Number(totalAmount),
        items,
      };

      await api.post("/orders", payload);

      alert("Order Created Successfully");

      setStoreId("");
      setTotalAmount("");
      setItems([]);
    } catch (error) {
      alert(error?.response?.data || error.message);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        <h1 className="text-3xl text-black font-bold mb-6">Create Order</h1>

        <input
          type="tel"
          placeholder="Store ID"
          value={storeId}
          onChange={(e) => setStoreId(e.target.value)}
          className="border text-black p-3 rounded-lg w-full mb-5"
        />

        <input
          type="number"
          placeholder="Total Amount"
          value={totalAmount}
          onChange={(e) => setTotalAmount(e.target.value)}
          className="border text-black p-3 rounded-lg w-full mb-5"
        />

        <h2 className="font-semibold  text-black mb-3">Add Items</h2>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <input
            type="number"
            placeholder="Item ID"
            value={itemId}
            onChange={(e) => setItemId(e.target.value)}
            className="border text-black p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Qty"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            className="border text-black p-3 rounded-lg"
          />
        </div>

        <button
          onClick={addItem}
          className="bg-green-600 text-white px-4 py-2 rounded-lg mb-5"
        >
          Add Item
        </button>

        <div className="space-y-2 mb-6">
          {items.map((item, i) => (
            <div key={i} className="bg-gray-100 p-2 rounded-lg">
              Item {item.itemId} | Qty {item.qty}
            </div>
          ))}
        </div>

        <button
          onClick={createOrder}
          className="bg-blue-600 text-white w-full py-3 rounded-lg"
        >
          Create Order
        </button>

      </div>
    </main>
  );
}