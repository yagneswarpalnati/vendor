"use client";

import { Bell, Menu, ChevronDown, X } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
  sidebarOpen: boolean;
}

export default function Header({ onMenuClick, sidebarOpen }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-3 flex items-center gap-3" role="banner">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        aria-label={sidebarOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={sidebarOpen}
        aria-controls="sidebar"
        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
      >
        {sidebarOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Menu className="w-5 h-5" aria-hidden="true" />
        )}
      </button>

      {/* Spacer on desktop */}
      <div className="flex-1" />

      <div className="flex items-center gap-2">
        {/* Store status */}
        <div
          className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-lg border border-green-100"
          role="status"
          aria-label="Store is currently open"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" />
          <span className="text-xs font-medium text-green-700">Store Open</span>
        </div>

        {/* Notifications */}
        <button
          aria-label="Notifications — 1 new notification"
          className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <Bell className="w-5 h-5" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"
          />
        </button>

        {/* Profile */}
        <button
          aria-label="Account menu for Fresh Mart vendor"
          aria-haspopup="menu"
          aria-expanded={false}
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div
            className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white text-sm font-semibold"
            aria-hidden="true"
          >
            FM
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-gray-900 leading-none">Fresh Mart</p>
            <p className="text-xs text-gray-500 mt-0.5">Vendor</p>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden md:block" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
