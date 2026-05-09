"use client";

import { useState, useCallback } from "react";
import { Package, Star, Download } from "lucide-react";
import { mockProducts, monthlyRevenue } from "@/lib/mock-data";
import RevenueChart from "@/components/charts/RevenueChart";
import MonthlyChart from "@/components/charts/MonthlyChart";
import CategoryChart from "@/components/charts/CategoryChart";
import Toast from "@/components/Toast";

const kpis = [
  { label: "Total Revenue (May)", value: "₹78,210", change: "+12.4%", up: true },
  { label: "Total Orders (May)", value: "216", change: "+18 vs Apr", up: true },
  { label: "Avg Order Value", value: "₹362", change: "+8%", up: true },
  { label: "Return Rate", value: "1.2%", change: "-0.3%", up: false },
];

const ranges = ["7D", "30D", "3M", "6M"] as const;
type Range = typeof ranges[number];

export default function AnalyticsPage() {
  const [activeRange, setActiveRange] = useState<Range>("30D");
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const topProducts = [...mockProducts].sort((a, b) => b.sales - a.sales);
  const maxSales = topProducts[0].sales;
  const totalRevenue = monthlyRevenue.reduce((s, m) => s + m.revenue, 0);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Analytics</h1>
          <p className="text-sm text-gray-500">Performance overview for May 2026</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div role="group" aria-label="Date range selection" className="flex">
            {ranges.map((r) => (
              <button
                key={r}
                onClick={() => setActiveRange(r)}
                aria-pressed={activeRange === r}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  activeRange === r ? "bg-green-600 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <button
            onClick={() => setToast(`Analytics report (${activeRange}) exported as CSV`)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 text-gray-600 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors"
            aria-label="Export analytics report"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Export
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <section aria-label="Key performance indicators" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <p className="text-xs text-gray-500">{k.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{k.value}</p>
            <p className={`text-xs font-medium mt-1.5 ${k.up ? "text-green-600" : "text-red-500"}`}>
              <span aria-hidden="true">{k.up ? "↑" : "↓"}</span>{" "}
              <span className="sr-only">{k.up ? "Up" : "Down"}:</span>
              {k.change}
            </p>
          </div>
        ))}
      </section>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-1">Daily Revenue &amp; Orders</h2>
          <p className="text-xs text-gray-400 mb-4">This week — revenue (solid) vs orders (dashed)</p>
          <RevenueChart />
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-1">Monthly Revenue</h2>
          <p className="text-xs text-gray-400 mb-4">Last 6 months · Total: ₹{(totalRevenue / 100000).toFixed(1)}L</p>
          <MonthlyChart />
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-1">Sales by Category</h2>
          <p className="text-xs text-gray-400 mb-3">Share of total revenue</p>
          <CategoryChart />
        </div>
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-1">Product Performance</h2>
          <p className="text-xs text-gray-400 mb-4">Units sold this month</p>
          <div className="space-y-3" role="list" aria-label="Product performance">
            {topProducts.map((p, i) => (
              <div key={p.id} role="listitem" className="flex items-center gap-3">
                <span className="text-xs font-bold text-gray-300 w-5 shrink-0" aria-label={`Rank ${i + 1}`}>{i + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-medium text-gray-800">{p.name}</p>
                    <div className="flex items-center gap-3 shrink-0 ml-2">
                      <span className="text-xs text-yellow-500 flex items-center gap-0.5" aria-label={`Rating: ${p.rating} out of 5`}>
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" aria-hidden="true" />{p.rating}
                      </span>
                      <span className="text-xs font-bold text-gray-900 w-16 text-right">{p.sales} <span className="sr-only">units</span></span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden" role="meter" aria-valuenow={p.sales} aria-valuemin={0} aria-valuemax={maxSales} aria-label={`${p.name}: ${p.sales} units`}>
                    <div className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400" style={{ width: `${(p.sales / maxSales) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue breakdown table */}
      <section aria-label="Product revenue breakdown" className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">Product Revenue Breakdown</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th scope="col" className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Units Sold</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Revenue</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Rating</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Contribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {topProducts.map((p) => {
                const revenue = p.price * p.sales;
                const totalRev = topProducts.reduce((s, x) => s + x.price * x.sales, 0);
                const contrib = ((revenue / totalRev) * 100).toFixed(1);
                return (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0" aria-hidden="true">
                          <Package className="w-4 h-4 text-green-500" />
                        </div>
                        <p className="font-medium text-gray-900 text-xs">{p.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3.5"><span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">{p.category}</span></td>
                    <td className="px-4 py-3.5 font-medium text-gray-700 text-xs">{p.sales}</td>
                    <td className="px-4 py-3.5 font-bold text-gray-900 text-xs">₹{revenue.toLocaleString()}</td>
                    <td className="px-4 py-3.5 text-xs text-yellow-500" aria-label={`${p.rating} out of 5`}>{p.rating} ★</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden" role="meter" aria-valuenow={parseFloat(contrib)} aria-valuemin={0} aria-valuemax={100} aria-label={`${contrib}% contribution`}>
                          <div className="h-full bg-green-500 rounded-full" style={{ width: `${contrib}%` }} />
                        </div>
                        <span className="text-xs text-gray-600">{contrib}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <Toast message={toast} onClose={closeToast} />
    </div>
  );
}
