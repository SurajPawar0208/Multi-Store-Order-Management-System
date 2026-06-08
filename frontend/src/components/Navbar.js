"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex gap-6">

        <Link href="/">Orders</Link>

        <Link href="/create-order">
          Create Order
        </Link>

        <Link href="/update-status">
          Update Status
        </Link>

        <Link href="/analytics">
          Analytics
        </Link>

<Link href="/archive-orders" >
  Archive
</Link>

      </div>
    </nav>
  );
}