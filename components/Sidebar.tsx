"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Package, ShoppingCart, Boxes, BarChart3,
  CreditCard, Tag, Settings, HelpCircle, ChevronRight, Store, LogOut, X,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/products", label: "Products", icon: Package },
  { href: "/orders", label: "Orders", icon: ShoppingCart },
  { href: "/inventory", label: "Inventory", icon: Boxes },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settlements", label: "Settlements", icon: CreditCard },
  { href: "/promotions", label: "Promotions", icon: Tag },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      id="sidebar"
      role="navigation"
      aria-label="Main navigation"
      aria-hidden={!isOpen && undefined}
      className={[
        // Base styles
        "flex flex-col w-60 bg-white border-r border-gray-200 shrink-0",
        // Mobile: fixed drawer
        "fixed inset-y-0 left-0 z-30 transition-transform duration-200 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full",
        // Desktop: static, always visible, no transition interference
        "lg:relative lg:translate-x-0 lg:z-auto",
      ].join(" ")}
    >
      {/* Logo + mobile close */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-100">
        <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center shrink-0" aria-hidden="true">
          <Store className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-gray-900 leading-none">Vendor Portal</p>
          <p className="text-xs text-green-600 mt-0.5">Fresh Mart</p>
        </div>
        {/* Close button — mobile only */}
        <button
          onClick={onClose}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors focus-visible:ring-2 focus-visible:ring-green-500"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto" role="list">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2" aria-hidden="true">
          Menu
        </p>
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              role="listitem"
              aria-current={active ? "page" : undefined}
              onClick={onClose}
              className={[
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors group",
                active
                  ? "bg-green-50 text-green-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              ].join(" ")}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${active ? "text-green-600" : "text-gray-400 group-hover:text-gray-600"}`}
                aria-hidden="true"
                strokeWidth={2}
              />
              <span className="flex-1">{label}</span>
              {active && <ChevronRight className="w-3.5 h-3.5 text-green-400" aria-hidden="true" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 pb-4 border-t border-gray-100 pt-3 space-y-0.5">
        <Link
          href="/settings"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors group"
        >
          <Settings className="w-4 h-4 text-gray-400 group-hover:text-gray-600" aria-hidden="true" strokeWidth={2} />
          Settings
        </Link>
        <Link
          href="/help"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors group"
        >
          <HelpCircle className="w-4 h-4 text-gray-400 group-hover:text-gray-600" aria-hidden="true" strokeWidth={2} />
          Help & Support
        </Link>
        <button
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors group"
          aria-label="Log out of vendor portal"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" strokeWidth={2} />
          Log Out
        </button>
      </div>
    </aside>
  );
}
