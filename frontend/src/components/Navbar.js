"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  
  const linkClass = (path) => {
    const isActive = pathname === path;
    return `px-4 py-2 border-b-2 transition-colors ${
      isActive 
        ? "border-accent text-accent" 
        : "border-transparent text-gray-400 hover:text-white hover:border-gray-500"
    }`;
  };

  return (
    <nav className="bg-panel-bg border-b border-panel-border shadow-[0_0_15px_rgba(0,0,0,0.5)] relative z-50 font-mono uppercase tracking-widest text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
        
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <div className="w-3 h-3 bg-secondary animate-pulse"></div>
          <span className="font-bold text-white tracking-[0.2em]">STORE</span>
        </div>

        <div className="flex flex-wrap gap-2 md:gap-6">
          <Link href="/" className={linkClass("/")}>
            Term_01: Orders
          </Link>
          <Link href="/create-order" className={linkClass("/create-order")}>
            Term_02: Create
          </Link>
          <Link href="/update-status" className={linkClass("/update-status")}>
            Term_03: Status
          </Link>
          <Link href="/analytics" className={linkClass("/analytics")}>
            Term_04: Analytics
          </Link>
          <Link href="/archive-orders" className={linkClass("/archive-orders")}>
            Term_05: Archive
          </Link>
        </div>
      </div>
    </nav>
  );
}