"use client";

import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ArchiveOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [archiving, setArchiving] = useState(false);

  // Fetch archived orders
  const fetchArchivedOrders = async () => {
    try {
      setLoading(true);
      const res = await api.get("/archive-orders/");
      setOrders(res.data?.data || []);

    } catch (err) {
      console.error("Error fetching archived orders:", err);
    } finally {
      setLoading(false);
    }
  };

  // Move old orders to archive
  const handleArchive = async () => {
    try {
      setArchiving(true);
      await api.post("/archive-orders/archive-old-orders");

      await fetchArchivedOrders(); // refresh after archiving
    } catch (err) {
      console.error("Archiving failed:", err);
    } finally {
      setArchiving(false);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await fetchArchivedOrders();
    };

    loadData();
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Archived Orders</h1>

      {/* Archive Button */}
      <button
        onClick={handleArchive}
        disabled={archiving}
        className="bg-red-600 text-white px-4 py-2 rounded mb-6"
      >
        {archiving ? "Archiving..." : "Archive Old Orders (30+ days)"}
      </button>

      {/* Loading */}
      {loading ? (
        <p>Loading archived orders...</p>
      ) : orders.length === 0 ? (
        <p>No archived orders found.</p>
      ) : (
        <div className="grid gap-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border p-4 rounded shadow-sm bg-white"

            >
              <p><b>Order ID:</b> {order._id}</p>
              <p><b>Store ID:</b> {order.storeId}</p>
              <p><b>Total:</b> ₹{order.totalAmount}</p>

              <p><b>Status:</b> {order.status}</p>
              <p className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleString()}
              </p>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}