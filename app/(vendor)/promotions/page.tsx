"use client";

import { useRef, useEffect, useState } from "react";
import { Plus, Tag, TrendingUp, Clock, XCircle, Zap, Percent } from "lucide-react";
import { mockPromotions } from "@/lib/mock-data";

export default function PromotionsPage() {
  const [showCreate, setShowCreate] = useState(false);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  // Focus first input when modal opens, restore focus on close
  useEffect(() => {
    if (showCreate) {
      firstInputRef.current?.focus();
    } else {
      openBtnRef.current?.focus();
    }
  }, [showCreate]);

  // Close on Escape inside modal
  const handleModalKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setShowCreate(false);
  };

  const active = mockPromotions.filter((p) => p.status === "active");
  const ended = mockPromotions.filter((p) => p.status === "ended");

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Promotions</h1>
          <p className="text-sm text-gray-500">Create offers and boost your sales</p>
        </div>
        <button
          ref={openBtnRef}
          onClick={() => setShowCreate(true)}
          aria-haspopup="dialog"
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors self-start"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          Create Promotion
        </button>
      </div>

      {/* Stats */}
      <section aria-label="Promotions summary" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Active Campaigns", value: active.length, icon: Zap, color: "text-green-600", bg: "bg-green-50" },
          { label: "Orders from Promos", value: mockPromotions.reduce((s, p) => s + p.orders, 0), icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Promo Revenue", value: `₹${(mockPromotions.reduce((s, p) => s + p.revenue, 0) / 1000).toFixed(1)}K`, icon: Percent, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Ended Campaigns", value: ended.length, icon: Clock, color: "text-gray-500", bg: "bg-gray-100" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-gray-500">{s.label}</p>
              <div className={`${s.bg} rounded-lg p-1.5`} aria-hidden="true">
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
          </div>
        ))}
      </section>

      {/* Promo type guide */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="list" aria-label="Promotion types">
        {[
          { icon: Percent, title: "Flat Discount", desc: "Offer X% off on selected products.", colorClass: "bg-green-50 text-green-600 border-green-100" },
          { icon: Tag, title: "Buy X Get Y", desc: "Encourage bulk purchases with combo deals.", colorClass: "bg-blue-50 text-blue-600 border-blue-100" },
          { icon: Zap, title: "Flash Sale", desc: "Time-limited deals for weekends.", colorClass: "bg-orange-50 text-orange-600 border-orange-100" },
        ].map((t) => (
          <button
            key={t.title}
            role="listitem"
            onClick={() => setShowCreate(true)}
            aria-label={`Create a ${t.title} promotion`}
            aria-haspopup="dialog"
            className={`text-left p-4 rounded-xl border-2 border-dashed ${t.colorClass} hover:opacity-80 transition-opacity`}
          >
            <t.icon className="w-6 h-6 mb-2" aria-hidden="true" />
            <p className="text-sm font-semibold mb-1">{t.title}</p>
            <p className="text-xs opacity-70">{t.desc}</p>
          </button>
        ))}
      </div>

      {/* Active promotions */}
      {active.length > 0 && (
        <section aria-label="Active campaigns">
          <h2 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true" />
            Active Campaigns ({active.length})
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {active.map((promo) => (
              <article key={promo.id} className="bg-white rounded-xl border border-green-200 shadow-sm p-5" aria-label={`Campaign: ${promo.name}`}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold" aria-label="Live campaign">LIVE</span>
                      <h3 className="text-sm font-bold text-gray-900">{promo.name}</h3>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{promo.id} · {promo.products} products</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">{promo.discount}% OFF</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-3">
                  {[
                    { label: "Orders", value: promo.orders },
                    { label: "Revenue", value: `₹${(promo.revenue / 1000).toFixed(1)}K` },
                    { label: "Ends", value: promo.endDate.slice(5) },
                  ].map((m) => (
                    <div key={m.label} className="bg-gray-50 rounded-lg p-2 text-center">
                      <p className="text-xs font-bold text-gray-900">{m.value}</p>
                      <p className="text-xs text-gray-400">{m.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    className="flex-1 py-2 text-xs font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    aria-label={`Edit campaign: ${promo.name}`}
                  >
                    Edit
                  </button>
                  <button
                    className="flex-1 py-2 text-xs font-medium text-red-600 border border-red-100 rounded-lg hover:bg-red-50 transition-colors"
                    aria-label={`End campaign: ${promo.name}`}
                  >
                    End Campaign
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Past campaigns */}
      <section aria-label="Past campaigns" className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-700">Past Campaigns</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm" aria-label="Ended promotions">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th scope="col" className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Campaign</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Period</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Discount</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Orders</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Revenue</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {ended.map((promo) => (
                <tr key={promo.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-gray-900 text-xs">{promo.name}</p>
                    <p className="text-xs text-gray-400">{promo.id}</p>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-600">
                    <time dateTime={promo.startDate}>{promo.startDate.slice(5)}</time>
                    {" – "}
                    <time dateTime={promo.endDate}>{promo.endDate.slice(5)}</time>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs font-bold text-gray-700">{promo.discount}% OFF</span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-700">{promo.orders}</td>
                  <td className="px-4 py-3.5">
                    <p className="text-xs font-bold text-gray-900">₹{promo.revenue.toLocaleString()}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                      <XCircle className="w-3 h-3" aria-hidden="true" />
                      Ended
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create promotion modal */}
      {showCreate && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          aria-modal="true"
          role="dialog"
          aria-labelledby="modal-title"
          onKeyDown={handleModalKeyDown}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            aria-hidden="true"
            onClick={() => setShowCreate(false)}
          />

          {/* Modal panel */}
          <div className="relative bg-white rounded-t-2xl sm:rounded-2xl shadow-xl w-full sm:max-w-md p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 id="modal-title" className="text-base font-bold text-gray-900">Create New Promotion</h2>
              <button
                onClick={() => setShowCreate(false)}
                aria-label="Close create promotion dialog"
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <XCircle className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="promo-name" className="block text-xs font-medium text-gray-700 mb-1.5">Campaign Name</label>
                <input
                  id="promo-name"
                  ref={firstInputRef}
                  type="text"
                  placeholder="e.g. Weekend Dairy Deal"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="promo-discount" className="block text-xs font-medium text-gray-700 mb-1.5">Discount %</label>
                  <input
                    id="promo-discount"
                    type="number"
                    min="1"
                    max="99"
                    placeholder="10"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label htmlFor="promo-type" className="block text-xs font-medium text-gray-700 mb-1.5">Type</label>
                  <select
                    id="promo-type"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  >
                    <option>Flat Discount</option>
                    <option>Buy X Get Y</option>
                    <option>Flash Sale</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="promo-start" className="block text-xs font-medium text-gray-700 mb-1.5">Start Date</label>
                  <input
                    id="promo-start"
                    type="date"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label htmlFor="promo-end" className="block text-xs font-medium text-gray-700 mb-1.5">End Date</label>
                  <input
                    id="promo-end"
                    type="date"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="block text-xs font-medium text-gray-700 mb-2">Apply to Products</legend>
                <div className="space-y-2 border border-gray-200 rounded-lg p-3 max-h-36 overflow-y-auto">
                  {["Fresh Whole Milk", "Greek Yogurt", "Brown Bread Loaf", "Baby Spinach", "Bananas"].map((name) => (
                    <label key={name} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        value={name}
                        className="w-4 h-4 accent-green-600"
                        aria-label={`Include ${name} in this promotion`}
                      />
                      <span className="text-sm text-gray-700">{name}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="flex gap-2 mt-5">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="flex-1 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Launch Campaign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
