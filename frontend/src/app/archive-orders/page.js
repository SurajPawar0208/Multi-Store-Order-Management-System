"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ArchiveOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [archiving, setArchiving] = useState(false);
  const [error, setError] = useState(null);

  const fetchArchivedOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get("/archive-orders/");
      setOrders(res.data?.data || []);
    } catch (err) {
      setError(err.message || "SYS_ERR: FETCH FAILED");
    } finally {
      setLoading(false);
    }
  };

  const handleArchive = async () => {
    try {
      setArchiving(true);
      setError(null);
      await api.post("/archive-orders/archive-old-orders");
      await fetchArchivedOrders();
    } catch (err) {
      setError(err.message || "SYS_ERR: ARCHIVE PROCEDURE FAILED");
    } finally {
      setArchiving(false);
    }
  };

  useEffect(() => {
    fetchArchivedOrders();
  }, []);

  return (
    <main className="min-h-screen p-6 relative">
      {error && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-red-950/80 border border-red-500 text-red-200 px-6 py-3 shadow-[0_0_15px_rgba(239,68,68,0.3)] backdrop-blur-sm flex items-center gap-3">
          <span className="font-mono text-sm uppercase tracking-wide">ERR: {error}</span>
          <button onClick={() => setError(null)} className="ml-4 hover:text-white">&times;</button>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <div className="mb-8 border-b-2 border-panel-border pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tight text-white mb-2 flex items-center gap-3">
              <div className="w-4 h-8 bg-secondary"></div>
              Archived Orders
            </h1>
            <p className="text-gray-400 font-mono text-sm uppercase tracking-widest">
              Module 05 // Cold Storage (30+ Days)
            </p>
          </div>
          
          <button
            onClick={handleArchive}
            disabled={archiving || loading}
            className="bg-red-900/50 hover:bg-red-900 border border-red-500 text-red-400 hover:text-white px-6 py-3 font-mono text-sm uppercase tracking-widest transition-all disabled:opacity-50 flex items-center gap-2 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
          >
            {archiving ? "Executing..." : "Execute Archive Routine"}
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center p-20 border border-panel-border bg-panel-bg">
             <div className="w-12 h-12 border-4 border-panel-border border-t-secondary rounded-full animate-spin mb-4"></div>
             <p className="font-mono text-gray-400 uppercase tracking-widest text-sm animate-pulse">Accessing Cold Storage...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-panel-bg border border-dashed border-panel-border p-16 text-center shadow-inner">
             <h2 className="text-xl font-mono text-gray-500 uppercase tracking-widest">Storage Empty</h2>
             <p className="text-gray-600 mt-2 font-mono text-sm uppercase">No archived records found.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-panel-bg/80 border border-panel-border p-5 relative overflow-hidden group opacity-80 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>
                
                <div className="flex justify-between items-start mb-3">
                  <p className="font-mono text-sm text-gray-300">
                    ORD_<span className="text-white font-bold">{order._id}</span>
                  </p>
                  <span className="text-xs bg-panel-border text-gray-400 px-2 py-0.5 font-mono border border-gray-600">
                    {order.status}
                  </span>
                </div>
                
                <div className="text-gray-400 font-mono text-xs space-y-1">
                  <p>STR_ID: <span className="text-gray-300">{order.storeId}</span></p>
                  <p>TOTAL: <span className="text-gray-300 font-bold">₹{order.totalAmount}</span></p>
                  <p>TS: {new Date(order.createdAt).toISOString().replace('T', ' ').substring(0, 19)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}