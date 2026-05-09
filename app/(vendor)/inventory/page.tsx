"use client";

import { useState, useId, useCallback, useRef, useEffect } from "react";
import { AlertTriangle, Package, RefreshCw, Search, TrendingDown, TrendingUp, Edit2, CheckCircle, X } from "lucide-react";
import { mockProducts, inventoryAlerts } from "@/lib/mock-data";
import Toast from "@/components/Toast";

function BulkUpdateModal({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  const firstRef = useRef<HTMLInputElement>(null);
  useEffect(() => { firstRef.current?.focus(); }, []);
  const handleKey = (e: React.KeyboardEvent) => { if (e.key === "Escape") onClose(); };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="bulk-modal-title" onKeyDown={handleKey}>
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" onClick={onClose} />
      <div className="relative bg-white rounded-t-2xl sm:rounded-2xl shadow-xl w-full sm:max-w-lg p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 id="bulk-modal-title" className="text-base font-bold text-gray-900">Bulk Update Stock</h2>
          <button onClick={onClose} aria-label="Close bulk update dialog" className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <p className="text-xs text-gray-500 mb-4">Update stock quantities for all your products at once.</p>
        <div className="space-y-2 max-h-72 overflow-y-auto">
          {mockProducts.map((p, i) => (
            <div key={p.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-800 truncate">{p.name}</p>
                <p className="text-xs text-gray-400">{p.category} · Current: {p.stock}</p>
              </div>
              <div>
                <label htmlFor={`bulk-stock-${p.id}`} className="sr-only">New stock for {p.name}</label>
                <input
                  id={`bulk-stock-${p.id}`}
                  ref={i === 0 ? firstRef : null}
                  type="number"
                  defaultValue={p.stock}
                  min="0"
                  placeholder="New qty"
                  className="w-20 px-2 py-1.5 text-sm text-center border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
          <button onClick={onSave} className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4" aria-hidden="true" />
            Save All
          </button>
        </div>
      </div>
    </div>
  );
}

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [stockEdits, setStockEdits] = useState<Record<string, number>>({});
  const [showBulk, setShowBulk] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);
  const searchId = useId();

  const filtered = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())
  );

  const totalStock = mockProducts.reduce((s, p) => s + p.stock, 0);
  const outOfStock = mockProducts.filter((p) => p.stock === 0).length;
  const lowStock = inventoryAlerts.length;

  return (
    <div className="p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Inventory</h1>
          <p className="text-sm text-gray-500">Track and manage your stock levels</p>
        </div>
        <button
          onClick={() => setShowBulk(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors self-start"
          aria-haspopup="dialog"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          Bulk Update
        </button>
      </div>

      {/* Stats */}
      <section aria-label="Inventory summary" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Units in Stock", value: totalStock, icon: Package, color: "text-green-600", bg: "bg-green-50" },
          { label: "Out of Stock", value: outOfStock, icon: TrendingDown, color: "text-red-500", bg: "bg-red-50" },
          { label: "Low Stock Alerts", value: lowStock, icon: AlertTriangle, color: "text-orange-500", bg: "bg-orange-50" },
          { label: "Products Tracked", value: mockProducts.length, icon: CheckCircle, color: "text-blue-600", bg: "bg-blue-50" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-500">{s.label}</p>
              <div className={`${s.bg} rounded-lg p-1.5`} aria-hidden="true"><s.icon className={`w-4 h-4 ${s.color}`} /></div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
          </div>
        ))}
      </section>

      {/* Low stock alert banner */}
      {inventoryAlerts.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4" role="alert">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-orange-800 mb-2">{inventoryAlerts.length} items need restocking</p>
              <div className="flex flex-wrap gap-2">
                {inventoryAlerts.map((item) => (
                  <span key={item.id} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                    {item.name} — only {item.stock} left
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => setToast("Restock request sent to supplier")}
              className="text-xs font-medium text-orange-700 hover:underline shrink-0 whitespace-nowrap"
              aria-label="Send restock order to supplier"
            >
              Order stock
            </button>
          </div>
        </div>
      )}

      {/* Search */}
      <div>
        <label htmlFor={searchId} className="sr-only">Search inventory</label>
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
          <input id={searchId} type="search" placeholder="Search products or category..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white" />
        </div>
      </div>

      {/* Inventory table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm" aria-label={`Inventory — ${filtered.length} products`}>
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th scope="col" className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock Level</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Demand</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((p) => {
                const maxStock = 150;
                const pct = Math.min((p.stock / maxStock) * 100, 100);
                const isLow = p.stock > 0 && p.stock < 20;
                const isOut = p.stock === 0;
                const isEditing = editingId === p.id;

                return (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${isOut ? "bg-red-50" : isLow ? "bg-orange-50" : "bg-green-50"}`} aria-hidden="true">
                          <Package className={`w-4 h-4 ${isOut ? "text-red-400" : isLow ? "text-orange-400" : "text-green-500"}`} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{p.name}</p>
                          <p className="text-xs text-gray-400">{p.id} · {p.unit}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4"><span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">{p.category}</span></td>
                    <td className="px-4 py-4">
                      <div className="space-y-1.5">
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <label htmlFor={`stock-${p.id}`} className="sr-only">New stock for {p.name}</label>
                            <input id={`stock-${p.id}`} type="number" min="0" defaultValue={p.stock} onChange={(e) => setStockEdits({ ...stockEdits, [p.id]: +e.target.value })} className="w-20 px-2 py-1 text-sm border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500" autoFocus />
                            <button onClick={() => { setEditingId(null); setToast(`Stock updated for ${p.name}`); }} aria-label={`Save stock for ${p.name}`} className="p-1.5 rounded-lg bg-green-600 text-white hover:bg-green-700">
                              <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <button onClick={() => setEditingId(null)} aria-label="Cancel edit" className="text-xs text-gray-400 hover:text-gray-600">Cancel</button>
                          </div>
                        ) : (
                          <span className={`text-sm font-bold ${isOut ? "text-red-500" : isLow ? "text-orange-500" : "text-gray-900"}`} aria-label={`${p.stock} units`}>{p.stock} units</span>
                        )}
                        <div className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden" role="meter" aria-valuenow={p.stock} aria-valuemin={0} aria-valuemax={maxStock} aria-label={`Stock: ${p.stock}/${maxStock}`}>
                          <div className={`h-full rounded-full ${isOut ? "bg-red-400" : isLow ? "bg-orange-400" : "bg-green-500"}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      {p.sales > 200 ? (
                        <span className="flex items-center gap-1 text-xs text-green-600"><TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />High</span>
                      ) : p.sales > 100 ? (
                        <span className="flex items-center gap-1 text-xs text-gray-500"><TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />Moderate</span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs text-gray-400"><TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />Low</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${isOut ? "bg-red-100 text-red-700" : isLow ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"}`}>
                        {isOut ? "Out of Stock" : isLow ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={() => setEditingId(isEditing ? null : p.id)}
                        aria-label={isEditing ? `Cancel editing ${p.name}` : `Edit stock for ${p.name}`}
                        aria-pressed={isEditing}
                        className="flex items-center gap-1.5 ml-auto text-xs font-medium text-green-600 hover:text-green-700 px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {isEditing ? "Cancel" : "Update"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showBulk && (
        <BulkUpdateModal
          onClose={() => setShowBulk(false)}
          onSave={() => { setShowBulk(false); setToast("Stock updated for all products"); }}
        />
      )}
      <Toast message={toast} onClose={closeToast} />
    </div>
  );
}
