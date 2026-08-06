"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";

function Card({ title, children }) {
  return (
    <div className="bg-panel-bg border border-panel-border p-6 mb-6 relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-1 h-full bg-secondary opacity-50 group-hover:opacity-100 transition-opacity"></div>
      <h2 className="text-xl font-bold mb-4 uppercase tracking-widest text-white flex items-center gap-2">
        <span className="w-2 h-2 bg-secondary block"></span>
        {title}
      </h2>
      <div className="space-y-1">
        {children}
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const [ordersPerDay, setOrdersPerDay] = useState([]);
  const [revenuePerStore, setRevenuePerStore] = useState([]);
  const [topItems, setTopItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const ordersRes = await api.get("/analytics/orders-per-day");
        const revenueRes = await api.get("/analytics/revenue-per-store");
        const topItemsRes = await api.get("/analytics/top-items");

        setOrdersPerDay(ordersRes.data.data || []);
        setRevenuePerStore(revenueRes.data.data || []);
        setTopItems(topItemsRes.data.data || []);
      } catch (err) {
        setError(err.message || "Network Error");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <main className="min-h-screen p-6 relative">
      {error && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-red-950/80 border border-red-500 text-red-200 px-6 py-3 shadow-[0_0_15px_rgba(239,68,68,0.3)] backdrop-blur-sm flex items-center gap-3">
          <span className="font-mono text-sm uppercase tracking-wide">SYS_ERR: {error}</span>
          <button onClick={() => setError(null)} className="ml-4 hover:text-white">&times;</button>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <div className="mb-8 border-b-2 border-panel-border pb-6">
          <h1 className="text-4xl font-black uppercase tracking-tight text-white mb-2 flex items-center gap-3">
            <div className="w-4 h-8 bg-secondary"></div>
            Data Analytics
          </h1>
          <p className="text-gray-400 font-mono text-sm uppercase tracking-widest">
            Module 04 // Metrics & Telemetry
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center p-20 border border-panel-border bg-panel-bg">
            <div className="w-12 h-12 border-4 border-panel-border border-t-secondary rounded-full animate-spin mb-4"></div>
            <p className="font-mono text-secondary uppercase tracking-widest text-sm animate-pulse">Compiling Metrics...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card title="Orders Per Day">
              {ordersPerDay.length === 0 ? <p className="text-gray-500 font-mono">NO DATA</p> : null}
              {ordersPerDay.map((item, i) => (
                <div key={i} className="flex justify-between py-3 border-b border-panel-border font-mono text-sm">
                  <span className="text-gray-400">{item._id || item.date}</span>
                  <span className="text-white font-bold">{item.totalOrders || item.count} <span className="text-gray-600 text-xs">UNITS</span></span>
                </div>
              ))}
            </Card>

            <Card title="Revenue Per Store">
              {revenuePerStore.length === 0 ? <p className="text-gray-500 font-mono">NO DATA</p> : null}
              {revenuePerStore.map((item, i) => (
                <div key={i} className="flex justify-between py-3 border-b border-panel-border font-mono text-sm">
                  <span className="text-gray-400">STR_{item._id || item.storeId}</span>
                  <span className="text-accent font-bold">₹{item.totalRevenue || item.revenue}</span>
                </div>
              ))}
            </Card>

            <Card title="Top Items">
              {topItems.length === 0 ? <p className="text-gray-500 font-mono">NO DATA</p> : null}
              {topItems.map((item, i) => (
                <div key={i} className="flex justify-between py-3 border-b border-panel-border font-mono text-sm">
                  <span className="text-gray-400">ITM_{item._id || item.itemId}</span>
                  <span className="text-white font-bold">{item.totalSold} <span className="text-gray-600 text-xs">SOLD</span></span>
                </div>
              ))}
            </Card>
          </div>
        )}
      </div>
    </main>
  );
}