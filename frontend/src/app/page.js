"use client";

import { useState, useEffect } from "react";
import api from "../services/api";
import socket from "../socket/socket";

export default function Home() {
  const [orders, setOrders] = useState([]);
  const [storeId, setStoreId] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [tab, setTab] = useState("active");

  const limit = 5;

  useEffect(() => {
    let isMounted = true;

    const fetchOrders = async () => {
      try {
        let url = `/orders?page=${page}&limit=${limit}`;

        if (storeId) url += `&storeId=${storeId}`;

        const response = await api.get(url);

        if (isMounted) {
         const allOrders = response.data.data || [];

const thirtyDaysAgo = new Date();
thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

const activeOrders = allOrders.filter(
  (order) => new Date(order.createdAt) >= thirtyDaysAgo
);

const archivedOrders = allOrders.filter(
  (order) => new Date(order.createdAt) < thirtyDaysAgo
);

setOrders(tab === "active" ? activeOrders : archivedOrders);
          setTotal(response.data.total || 0);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();

    socket.on("new-order", fetchOrders);
    socket.on("order-status-updated", fetchOrders);

    return () => {
      isMounted = false;
      socket.off("new-order", fetchOrders);
      socket.off("order-status-updated", fetchOrders);
    };
  }, [page, storeId, tab]);

  const handleSearch = async () => {
  let url = `/orders?page=1&limit=${limit}`;
  if (storeId) url += `&storeId=${storeId}`;

  const response = await api.get(url);

  const allOrders = response.data.data || [];

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const activeOrders = allOrders.filter(
    (order) => new Date(order.createdAt) >= thirtyDaysAgo
  );

  const archivedOrders = allOrders.filter(
    (order) => new Date(order.createdAt) < thirtyDaysAgo
  );

  setOrders(tab === "active" ? activeOrders : archivedOrders);
  setTotal(tab === "active" ? activeOrders.length : archivedOrders.length);
  setPage(1);
};

  const badge = (status) => {
    const base = "px-3 py-1 text-sm rounded-full font-medium";
    switch (status) {
      case "DELIVERED":
        return `${base} bg-green-100 text-green-700`;
      case "CANCELLED":
        return `${base} bg-red-100 text-red-700`;
      case "READY":
        return `${base} bg-blue-100 text-blue-700`;
      case "PREPARING":
        return `${base} bg-orange-100 text-orange-700`;
      default:
        return `${base} bg-yellow-100 text-yellow-700`;
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl text-black mx-auto text-opacity-0">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl text-black font-bold">Orders Dashboard</h1>
          <p className="text-black">Manage all store orders in real time</p>
        </div>

        {/* Search */}
        <div className=" bg-white shadow rounded-xl p-4 flex gap-3 mb-6">
          <input 
            type="tel"
            placeholder="Store ID"
            value={storeId}
            onChange={(e) => setStoreId(e.target.value)}
            className="text-black border rounded-lg p-3 w-full"
          />

          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-black px-6 rounded-lg"
          >
            Search
          </button>
        </div>

<div className="flex gap-3 mb-6">
  <button
    onClick={() => setTab("active")}
    className={`px-4 py-2 rounded ${
      tab === "active" ? "bg-blue-600 text-white" : "bg-gray-200"
    }`}
  >
    Active Orders (≤ 30 days)
  </button>

  <button
    onClick={() => setTab("archive")}
    className={`px-4 py-2 rounded ${
      tab === "archive" ? "bg-black text-white" : "bg-gray-200"
    }`}
  >
    Archived Orders (30+ days)
  </button>
</div>

        {/* Orders */}
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white p-10 text-center rounded-xl shadow">
              <h2 className="text-xl font-semibold">No Orders Found</h2>
              <p className="text-gray-500 mt-2">
                Try changing filters or create a new order.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition"
              >
                <div className="flex justify-between">
                  <p className="font-semibold">Order #{order._id}</p>
                  <span className={badge(order.status)}>
                    {order.status}
                  </span>
                </div>

                <div className="mt-3 text-gray-700 space-y-1">
                  <p><b>Store:</b> {order.storeId}</p>
                  <p><b>Total:</b> ₹{order.totalAmount}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-4 py-2 border rounded-lg disabled:opacity-50"
          >
            Prev
          </button>

          <span className="font-semibold">Page {page}</span>

          <button
            disabled={page * limit >= total}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 border rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}