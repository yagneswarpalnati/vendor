"use client";

import { useCallback, useState } from "react";
import {
  TrendingUp, ShoppingCart, Package, AlertTriangle,
  ArrowUpRight, ArrowDownRight, Plus, Eye, Download,
} from "lucide-react";
import Link from "next/link";
import { mockOrders, mockProducts, inventoryAlerts, revenueData } from "@/lib/mock-data";
import RevenueChart from "@/components/charts/RevenueChart";
import Toast from "@/components/Toast";

const statusColors: Record<string, string> = {
  delivered: "bg-green-100 text-green-700",
  processing: "bg-blue-100 text-blue-700",
  pending: "bg-yellow-100 text-yellow-700",
  cancelled: "bg-red-100 text-red-700",
};

const stats = [
  { label: "Revenue This Week", value: "₹78,210", change: "+12.4%", up: true, sub: "vs last week ₹69,580", icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
  { label: "Active Orders", value: "12", change: "+3", up: true, sub: "from yesterday", icon: ShoppingCart, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Products Listed", value: "10", change: "2 inactive", up: false, sub: "out of stock", icon: Package, color: "text-purple-600", bg: "bg-purple-50" },
  { label: "Low Stock Alerts", value: "3", change: "Action needed", up: false, sub: "items below threshold", icon: AlertTriangle, color: "text-orange-600", bg: "bg-orange-50" },
];

export default function DashboardPage() {
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const recentOrders = mockOrders.slice(0, 5);
  const topProducts = [...mockProducts].sort((a, b) => b.sales - a.sales).slice(0, 5);
  const todayRevenue = revenueData.at(-1)!.revenue;
  const todayOrders = revenueData.at(-1)!.orders;

  return (
    <div className="p-4 sm:p-6 space-y-5">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-0 justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Good Afternoon, Fresh Mart!{" "}
            <span aria-hidden="true">👋</span>
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Here&apos;s what&apos;s happening with your store today.</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/products/add"
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Add Product
          </Link>
          <button
            onClick={() => setToast("Weekly report downloaded as PDF")}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
            aria-label="Download weekly report"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Report</span>
          </button>
        </div>
      </div>

      {/* Today quick stats */}
      <section aria-label="Today's quick stats">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          <div className="bg-green-600 rounded-xl p-4 text-white">
            <p className="text-green-200 text-xs font-medium">Today&apos;s Revenue</p>
            <p className="text-2xl font-bold mt-1">₹{todayRevenue.toLocaleString()}</p>
            <p className="text-green-200 text-xs mt-1">{todayOrders} orders</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <p className="text-gray-500 text-xs font-medium">Avg Order Value</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">₹{Math.round(todayRevenue / todayOrders)}</p>
            <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              <span><span className="sr-only">Up </span>+8% vs yesterday</span>
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <p className="text-gray-500 text-xs font-medium">Orders Pending</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">2</p>
            <p className="text-yellow-600 text-xs mt-1">Needs attention</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100">
            <p className="text-gray-500 text-xs font-medium">Return Rate</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">1.2%</p>
            <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
              <ArrowDownRight className="w-3 h-3" aria-hidden="true" />
              <span><span className="sr-only">Down </span>-0.3% this week</span>
            </p>
          </div>
        </div>
      </section>

      {/* KPI cards */}
      <section aria-label="Weekly KPIs">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gray-500 font-medium">{s.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
                </div>
                <div className={`${s.bg} rounded-lg p-2`} aria-hidden="true">
                  <s.icon className={`w-5 h-5 ${s.color}`} />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                {s.up ? (
                  <ArrowUpRight className="w-3.5 h-3.5 text-green-500 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-orange-400 shrink-0" aria-hidden="true" />
                )}
                <span className={`text-xs font-medium ${s.up ? "text-green-600" : "text-orange-500"}`}>
                  <span className="sr-only">{s.up ? "Up: " : "Warning: "}</span>{s.change}
                </span>
                <span className="text-xs text-gray-400">{s.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">Revenue &amp; Orders</h2>
              <p className="text-xs text-gray-500">This week&apos;s performance</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500" aria-hidden="true">
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-green-600 inline-block rounded" />Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-orange-500 inline-block rounded" />Orders</span>
            </div>
          </div>
          <RevenueChart />
        </div>

        {/* Low stock alerts */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Low Stock Alerts</h2>
            <Link href="/inventory" className="text-xs text-green-600 hover:underline font-medium" aria-label="View all inventory alerts">
              View All
            </Link>
          </div>
          <div className="space-y-4" role="list" aria-label="Low stock items">
            {inventoryAlerts.map((item) => {
              const pct = Math.round((item.stock / item.threshold) * 100);
              return (
                <div key={item.id} className="space-y-1.5" role="listitem">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-gray-800">{item.name}</p>
                    <span className="text-xs text-orange-600 font-semibold">{item.stock} left</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden" role="meter" aria-valuenow={item.stock} aria-valuemin={0} aria-valuemax={item.threshold} aria-label={`${item.name}: ${item.stock} of ${item.threshold}`}>
                    <div className="h-full rounded-full bg-orange-400" style={{ width: `${Math.min(pct, 100)}%` }} />
                  </div>
                  <p className="text-xs text-gray-400">Threshold: {item.threshold} {item.unit}</p>
                </div>
              );
            })}
          </div>
          <Link href="/inventory" className="mt-4 w-full flex items-center justify-center gap-2 py-2 border border-orange-200 bg-orange-50 text-orange-700 text-xs font-medium rounded-lg hover:bg-orange-100 transition-colors">
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            Restock Products
          </Link>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <section className="xl:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden" aria-label="Recent orders">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-900">Recent Orders</h2>
            <Link href="/orders" className="flex items-center gap-1 text-xs text-green-600 hover:underline font-medium" aria-label="View all orders">
              View All <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px] text-sm" aria-label="Recent orders list">
              <thead className="sr-only">
                <tr><th scope="col">Order</th><th scope="col">Total</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-xs font-semibold text-gray-800">{order.id}</p>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5 truncate max-w-[200px]">
                        {order.customer} · {order.items[0]}{order.items.length > 1 ? ` +${order.items.length - 1}` : ""}
                      </p>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <p className="text-xs font-bold text-gray-900">₹{order.total}</p>
                      <p className="text-xs text-gray-400">{order.date.split(" ")[1]}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden" aria-label="Top products">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-900">Top Products</h2>
            <Link href="/analytics" className="text-xs text-green-600 hover:underline font-medium">Analytics</Link>
          </div>
          <ol className="divide-y divide-gray-50">
            {topProducts.map((p, i) => (
              <li key={p.id} className="flex items-center gap-3 px-5 py-3">
                <span className="text-xs font-bold text-gray-300 w-4 shrink-0" aria-label={`Rank ${i + 1}`}>{i + 1}</span>
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0" aria-hidden="true">
                  <Package className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800 truncate">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.sales} sold</p>
                </div>
                <p className="text-xs font-bold text-gray-900 shrink-0">₹{p.price}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <Toast message={toast} onClose={closeToast} />
    </div>
  );
}
