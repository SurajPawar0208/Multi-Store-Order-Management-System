"use client";

import { useState } from "react";
import api from "../../services/api";

export default function UpdateStatus() {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState("PLACED");

  const updateStatus = async () => {
    try {
      if (!orderId) return alert("Please enter Order ID");

      const response = await api.patch(
        `/orders/${orderId.trim()}/status`,
        { status }
      );

      alert("Order Status Updated Successfully");

      setOrderId("");
      setStatus("PLACED");
    } catch (error) {
      alert(error?.response?.data || error.message);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-2xl text-black font-bold mb-6 text-center">
          Update Order Status
        </h1>

        <input
          type="text"
          placeholder="Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          className="border text-black p-3 rounded-lg w-full mb-5"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border text-black p-3 rounded-lg w-full mb-6"
        >
          <option value="PLACED">PLACED</option>
          <option value="PREPARING">PREPARING</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>

        <button
          onClick={updateStatus}
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg"
        >
          Update Status
        </button>

      </div>
    </main>
  );
}