"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";

function Card({ title, children }) {
  return (
    <div className="bg-white shadow rounded-2xl p-6 mb-6">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      {children}
    </div>
  );
}

export default function AnalyticsPage() {
  const [ordersPerDay, setOrdersPerDay] = useState([]);
  const [revenuePerStore, setRevenuePerStore] = useState([]);
  const [topItems, setTopItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const ordersRes = await api.get("/analytics/orders-per-day");
        const revenueRes = await api.get("/analytics/revenue-per-store");
        const topItemsRes = await api.get("/analytics/top-items");

        setOrdersPerDay(ordersRes.data.data || []);
        setRevenuePerStore(revenueRes.data.data || []);
        setTopItems(topItemsRes.data.data || []);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <main className="p-8">
        <h1 className="text-3xl font-bold">Loading Analytics...</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl text-black mx-auto">

        <h1 className="text-4xl text-black font-bold mb-8">
          Analytics Dashboard
        </h1>

        <Card title="Orders Per Day">
          {ordersPerDay.map((item, i) => (
            <p key={i} className="py-2 text-black border-b p-4">
              {item._id || item.date} → {item.totalOrders || item.count}
            </p>
          ))}
        </Card>

        <Card title="Revenue Per Store">
          {revenuePerStore.map((item, i) => (
            <p key={i} className="py-2 border-b text-black p-4">
              Store {item._id || item.storeId} → ₹{item.totalRevenue || item.revenue}
            </p>
          ))}
        </Card>

        <Card title="Top Items">
          {topItems.map((item, i) => (
            <p key={i} className="py-2 border-b text-black p-4">
              Item {item._id || item.itemId} → {item.totalQty || item.quantity} sold
            </p>
          ))}
        </Card>

      </div>
    </main>
  );
}