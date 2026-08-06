"use client";

import { useState } from "react";
import api from "../../services/api";

export default function UpdateStatus() {
  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState("PLACED");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const updateStatus = async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      if (!orderId) throw new Error("MISSING ORDER ID");

      await api.patch(
        `/orders/${orderId.trim()}/status`,
        { status }
      );

      setSuccess(true);
      setOrderId("");
      setStatus("PLACED");
      
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "SYS_ERR: UPDATE FAILED");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 relative">
      {error && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-red-950/80 border border-red-500 text-red-200 px-6 py-3 shadow-[0_0_15px_rgba(239,68,68,0.3)] backdrop-blur-sm flex items-center gap-3">
          <span className="font-mono text-sm uppercase tracking-wide">ERR: {error}</span>
          <button onClick={() => setError(null)} className="ml-4 hover:text-white">&times;</button>
        </div>
      )}

      {success && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-green-950/80 border border-green-500 text-green-200 px-6 py-3 shadow-[0_0_15px_rgba(34,197,94,0.3)] backdrop-blur-sm flex items-center gap-3">
          <span className="font-mono text-sm uppercase tracking-wide">STATUS OVERRIDE CONFIRMED</span>
        </div>
      )}

      <div className="bg-panel-bg border border-panel-border shadow-2xl p-8 w-full max-w-md relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-secondary"></div>

        <div className="mb-8 border-b border-panel-border pb-4 text-center">
          <h1 className="text-2xl text-white font-black uppercase tracking-tight flex items-center justify-center gap-3">
            <span className="text-secondary">~</span> Update Status
          </h1>
          <p className="text-gray-400 font-mono text-xs tracking-widest mt-2">MODULE 03 // STATE_OVERRIDE</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-gray-400 font-mono text-xs mb-2 uppercase">Target Order ID</label>
            <input
              type="text"
              placeholder="ORD_XXXXX"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="bg-background border border-panel-border text-white font-mono p-4 rounded-none w-full focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="block text-gray-400 font-mono text-xs mb-2 uppercase">New State</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="bg-background border border-panel-border text-white font-mono p-4 rounded-none w-full focus:outline-none focus:border-accent transition-colors appearance-none"
            >
              <option value="PLACED">PLACED</option>
              <option value="PREPARING">PREPARING</option>
              <option value="READY">READY</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
          </div>

          <button
            onClick={updateStatus}
            disabled={loading}
            className="bg-accent hover:bg-accent-hover text-black font-black font-mono uppercase tracking-widest w-full py-4 mt-4 transition-colors disabled:opacity-50"
          >
            {loading ? "PROCESSING..." : "FORCE UPDATE"}
          </button>
        </div>
      </div>
    </main>
  );
}