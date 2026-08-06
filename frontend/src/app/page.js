"use client";

import { useState, useEffect } from "react";
import api from "../services/api";
import getSocket from "../socket/socket";

export default function Home() {
  const [orders, setOrders] = useState([]);
  const [storeId, setStoreId] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [tab, setTab] = useState("active");
  
  // Industrial robustness states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const limit = 5;

  useEffect(() => {
    let isMounted = true;

    const fetchOrders = async () => {
      if (isMounted) setLoading(true);
      if (isMounted) setError(null);
      
      try {
        if (tab === "active") {
          let url = `/orders?page=${page}&limit=${limit}`;
          if (storeId) url += `&storeId=${storeId}`;

          const response = await api.get(url);

          if (isMounted) {
            setOrders(response.data.data || []);
            setTotal(response.data.total || 0);
          }
        } else {
          // Archive Tab logic
          const response = await api.get('/archive-orders');
          if (isMounted) {
            let allArchived = response.data.data || [];
            if (storeId) {
              allArchived = allArchived.filter(o => String(o.storeId) === storeId);
            }
            setTotal(allArchived.length);
            const start = (page - 1) * limit;
            setOrders(allArchived.slice(start, start + limit));
          }
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
        if (isMounted) {
          setError(err.response?.data?.message || err.message || "Failed to connect to the server.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchOrders();

    const socket = getSocket();
    socket.on("new-order", fetchOrders);
    socket.on("order-status-updated", fetchOrders);

    return () => {
      isMounted = false;
      socket.off("new-order", fetchOrders);
      socket.off("order-status-updated", fetchOrders);
    };
  }, [page, storeId, tab]);

  const handleSearch = () => {
    // Setting page to 1 will trigger useEffect to fetch with the current storeId and tab
    setPage(1);
  };

  const getStatusBadge = (status) => {
    const base = "px-3 py-1 text-xs font-mono uppercase tracking-widest border";
    switch (status) {
      case "DELIVERED":
        return `${base} bg-green-500/10 text-green-400 border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.2)]`;
      case "CANCELLED":
        return `${base} bg-red-500/10 text-red-400 border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]`;
      case "READY":
        return `${base} bg-secondary/10 text-secondary border-secondary/50 shadow-[0_0_10px_rgba(0,229,255,0.2)]`;
      case "PREPARING":
        return `${base} bg-orange-500/10 text-orange-400 border-orange-500/50 shadow-[0_0_10px_rgba(249,115,22,0.2)] animate-pulse-slow`;
      default:
        return `${base} bg-accent/10 text-accent border-accent/50 shadow-[0_0_10px_rgba(250,204,21,0.2)]`;
    }
  };

  return (
    <main className="min-h-screen p-6 relative">
      {/* Error Toast */}
      {error && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-red-950/80 border border-red-500 text-red-200 px-6 py-3 shadow-[0_0_15px_rgba(239,68,68,0.3)] backdrop-blur-sm flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="font-mono text-sm uppercase tracking-wide">SYSTEM ERROR: {error}</span>
          <button onClick={() => setError(null)} className="ml-4 hover:text-white">&times;</button>
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        {/* Header - Industrial Style */}
        <div className="mb-8 border-b-2 border-panel-border pb-6 flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tight text-white mb-2 flex items-center gap-3">
              <div className="w-4 h-8 bg-secondary"></div>
              Orders Terminal
            </h1>
            <p className="text-gray-400 font-mono text-sm uppercase tracking-widest">
              Live Monitoring Dashboard v1.0.0
            </p>
          </div>
          <div className="text-right">
             <div className="flex items-center gap-2 text-xs font-mono">
               <span className="relative flex h-3 w-3">
                 <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${error ? 'bg-red-400' : 'bg-secondary'}`}></span>
                 <span className={`relative inline-flex rounded-full h-3 w-3 ${error ? 'bg-red-500' : 'bg-secondary'}`}></span>
               </span>
               <span className={error ? 'text-red-400' : 'text-secondary'}>
                 {error ? 'SYS_OFFLINE' : 'SYS_ONLINE'}
               </span>
             </div>
          </div>
        </div>

        {/* Controls Panel */}
        <div className="bg-panel-bg border border-panel-border p-5 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-secondary"></div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <input 
              type="text"
              placeholder="ENTER STORE_ID..."
              value={storeId}
              onChange={(e) => setStoreId(e.target.value)}
              className="bg-background border border-panel-border text-foreground font-mono p-3 w-full md:w-64 focus:outline-none focus:border-accent transition-colors uppercase placeholder-gray-600"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-panel-border hover:bg-accent hover:text-black border border-transparent text-white font-mono uppercase tracking-wider px-6 py-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Scan
            </button>
          </div>

          <div className="flex gap-2 w-full md:w-auto p-1 bg-background border border-panel-border">
            <button
              onClick={() => setTab("active")}
              className={`px-6 py-2 font-mono text-sm uppercase tracking-wider transition-colors ${
                tab === "active" ? "bg-accent text-black font-bold" : "text-gray-400 hover:text-white"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setTab("archive")}
              className={`px-6 py-2 font-mono text-sm uppercase tracking-wider transition-colors ${
                tab === "archive" ? "bg-panel-border text-white font-bold" : "text-gray-400 hover:text-white"
              }`}
            >
              Archived
            </button>
          </div>
        </div>

        {/* Orders Feed */}
        <div className="space-y-4 relative min-h-[300px]">
          {loading ? (
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-panel-bg/50 backdrop-blur-sm border border-panel-border z-10">
                <div className="w-12 h-12 border-4 border-panel-border border-t-secondary rounded-full animate-spin mb-4"></div>
                <p className="font-mono text-secondary uppercase tracking-widest text-sm animate-pulse">Fetching Data...</p>
             </div>
          ) : null}

          {!loading && orders.length === 0 ? (
            <div className="bg-panel-bg border border-dashed border-panel-border p-16 text-center shadow-inner">
              <svg className="mx-auto h-12 w-12 text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
              <h2 className="text-xl font-mono text-gray-400 uppercase tracking-widest">No Records Found</h2>
              <p className="text-gray-600 mt-2 font-mono text-sm uppercase">
                Adjust parameters to retry scan.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className="bg-panel-bg border border-panel-border p-5 hover:border-gray-500 transition-colors group relative overflow-hidden flex flex-col sm:flex-row justify-between sm:items-center gap-4"
              >
                {/* Decorative hardware lines */}
                <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-panel-border group-hover:border-accent transition-colors"></div>
                <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-panel-border group-hover:border-accent transition-colors"></div>
                
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <p className="font-mono text-lg text-white">
                      <span className="text-gray-500">ORD_</span>{order._id.substring(0, 8)}<span className="text-gray-600">...</span>
                    </p>
                    <span className="text-xs bg-panel-border text-gray-400 px-2 py-0.5 font-mono">
                      STR_{order.storeId}
                    </span>
                  </div>
                  
                  <div className="text-gray-400 font-mono text-sm flex gap-6">
                    <p>TOTAL: <span className="text-white font-bold">₹{order.totalAmount?.toFixed(2) || '0.00'}</span></p>
                    <p>TS: {new Date(order.createdAt).toISOString().replace('T', ' ').substring(0, 19)}</p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center">
                  <span className={getStatusBadge(order.status)}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-8 border-t-2 border-panel-border pt-6 font-mono text-sm uppercase">
          <button
            disabled={page === 1 || loading}
            onClick={() => setPage((p) => p - 1)}
            className="px-6 py-2 border border-panel-border hover:bg-panel-border hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
          >
            &lt; Previous
          </button>

          <span className="text-gray-400 tracking-widest">
            PAGE <span className="text-white font-bold">{page}</span>
          </span>

          <button
            disabled={page * limit >= total || loading}
            onClick={() => setPage((p) => p + 1)}
            className="px-6 py-2 border border-panel-border hover:bg-panel-border hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
          >
            Next &gt;
          </button>
        </div>
      </div>
    </main>
  );
}