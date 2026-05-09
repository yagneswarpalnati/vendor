"use client";

import { useState, useId, useCallback } from "react";
import { Search, Filter, MapPin, Clock, Package, CheckCircle, XCircle, Loader, ChevronDown, X } from "lucide-react";
import { mockOrders } from "@/lib/mock-data";
import Toast from "@/components/Toast";

type Status = "all" | "pending" | "processing" | "delivered" | "cancelled";

const tabs: { label: string; value: Status }[] = [
  { label: "All Orders", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Processing", value: "processing" },
  { label: "Delivered", value: "delivered" },
  { label: "Cancelled", value: "cancelled" },
];

const statusConfig: Record<string, { color: string; icon: React.ElementType; label: string }> = {
  pending: { color: "bg-yellow-100 text-yellow-700", icon: Clock, label: "Pending" },
  processing: { color: "bg-blue-100 text-blue-700", icon: Loader, label: "Processing" },
  delivered: { color: "bg-green-100 text-green-700", icon: CheckCircle, label: "Delivered" },
  cancelled: { color: "bg-red-100 text-red-700", icon: XCircle, label: "Cancelled" },
};

const actionsByStatus: Record<string, string[]> = {
  pending: ["Accept Order", "Reject Order"],
  processing: ["Mark as Ready", "Contact Delivery"],
  delivered: ["View Invoice"],
  cancelled: ["View Details"],
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<Status>("all");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);
  const tablistId = useId();
  const searchId = useId();

  const filtered = mockOrders.filter((o) => {
    const matchTab = activeTab === "all" || o.status === activeTab;
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const counts: Record<Status, number> = {
    all: mockOrders.length,
    pending: mockOrders.filter((o) => o.status === "pending").length,
    processing: mockOrders.filter((o) => o.status === "processing").length,
    delivered: mockOrders.filter((o) => o.status === "delivered").length,
    cancelled: mockOrders.filter((o) => o.status === "cancelled").length,
  };

  return (
    <div className="p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Orders</h1>
          <p className="text-sm text-gray-500">{mockOrders.length} total orders today</p>
        </div>
        <button
          onClick={() => setToast("Orders exported as CSV")}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors self-start"
          aria-label="Export orders to CSV"
        >
          <Filter className="w-4 h-4" aria-hidden="true" />
          Export
        </button>
      </div>

      {/* Summary cards */}
      <section aria-label="Order summary" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Today's Revenue", value: "₹3,097", sub: "from 10 orders" },
          { label: "Delivered", value: counts.delivered, sub: "on time" },
          { label: "Processing", value: counts.processing, sub: "in progress" },
          { label: "Avg Fulfillment", value: "8 min", sub: "delivery time" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </section>

      {/* Tabs + search */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center border-b border-gray-100">
          <div role="tablist" aria-label="Filter orders by status" id={tablistId} className="flex overflow-x-auto px-4 pt-1 sm:pt-0">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                role="tab"
                aria-selected={activeTab === tab.value}
                aria-controls={`tabpanel-${tab.value}`}
                onClick={() => setActiveTab(tab.value)}
                className={`flex items-center gap-2 px-3 py-3.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${activeTab === tab.value ? "border-green-600 text-green-700" : "border-transparent text-gray-500 hover:text-gray-700"}`}
              >
                {tab.label}
                <span aria-hidden="true" className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${activeTab === tab.value ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{counts[tab.value]}</span>
              </button>
            ))}
          </div>
          <div className="px-4 pb-3 sm:pb-0 sm:ml-auto sm:py-2">
            <label htmlFor={searchId} className="sr-only">Search by order ID or customer</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
              <input id={searchId} type="search" placeholder="Search order or customer..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8 pr-4 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 w-full sm:w-52" />
            </div>
          </div>
        </div>

        <div id={`tabpanel-${activeTab}`} role="tabpanel" aria-label={`${tabs.find((t) => t.value === activeTab)?.label} orders`} className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm" aria-live="polite">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th scope="col" className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Items</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Time</th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((order) => {
                const sc = statusConfig[order.status];
                const StatusIcon = sc.icon;
                const isExpanded = expandedId === order.id;

                return (
                  <>
                    <tr key={order.id} className={`hover:bg-gray-50 transition-colors ${isExpanded ? "bg-gray-50" : ""}`}>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900 text-xs">{order.id}</p>
                        <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span className="truncate max-w-[100px]">{order.address.split(",")[0]}</span>
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 shrink-0" aria-hidden="true">{order.customer[0]}</div>
                          <p className="text-sm text-gray-700 font-medium">{order.customer}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 max-w-[180px]">
                        <p className="text-xs text-gray-600 truncate">{order.items[0]}</p>
                        {order.items.length > 1 && <p className="text-xs text-gray-400">+{order.items.length - 1} more</p>}
                      </td>
                      <td className="px-4 py-4"><p className="font-bold text-gray-900">₹{order.total}</p></td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${sc.color}`}>
                          <StatusIcon className="w-3 h-3" aria-hidden="true" />
                          {sc.label}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-xs text-gray-400">
                        <time dateTime={order.date}>{order.date.split(" ")[1]}</time>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : order.id)}
                          aria-expanded={isExpanded}
                          aria-label={isExpanded ? `Collapse order ${order.id}` : `View details for order ${order.id}`}
                          className="flex items-center gap-1 text-xs font-medium text-green-600 hover:text-green-700 px-2 py-1 rounded hover:bg-green-50 transition-colors ml-auto"
                        >
                          View
                          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`} aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr key={`detail-${order.id}`} aria-label={`Order ${order.id} details`}>
                        <td colSpan={7} className="px-5 py-4 bg-green-50 border-b border-green-100">
                          <div className="flex items-start justify-between gap-4">
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Delivery Address</p>
                                <p className="text-xs font-medium text-gray-900">{order.address}</p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Order Time</p>
                                <time className="text-xs font-medium text-gray-900" dateTime={order.date}>{order.date}</time>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">All Items</p>
                                <ul className="space-y-0.5">
                                  {order.items.map((item, i) => (
                                    <li key={i} className="text-xs text-gray-800">• {item}</li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Order Total</p>
                                <p className="text-sm font-bold text-gray-900">₹{order.total}</p>
                              </div>
                            </div>
                            <div className="flex flex-col gap-2 shrink-0">
                              {(actionsByStatus[order.status] || []).map((action) => (
                                <button
                                  key={action}
                                  onClick={() => { setExpandedId(null); setToast(`${action}: ${order.id}`); }}
                                  className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
                                    action.includes("Reject") || action.includes("Cancel")
                                      ? "bg-red-100 text-red-700 hover:bg-red-200"
                                      : "bg-green-600 text-white hover:bg-green-700"
                                  }`}
                                >
                                  {action}
                                </button>
                              ))}
                              <button onClick={() => setExpandedId(null)} aria-label="Collapse order details" className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1 justify-center">
                                <X className="w-3 h-3" aria-hidden="true" /> Close
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400" role="status" aria-live="polite">
              <Package className="w-10 h-10 mx-auto mb-2 opacity-30" aria-hidden="true" />
              <p className="text-sm">No orders found</p>
            </div>
          )}
        </div>
      </div>

      <Toast message={toast} onClose={closeToast} />
    </div>
  );
}
