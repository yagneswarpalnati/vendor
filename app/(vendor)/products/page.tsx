"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { Plus, Search, Package, Edit2, Trash2, Eye, ArrowUpDown, X, AlertTriangle, CheckCircle } from "lucide-react";
import { mockProducts } from "@/lib/mock-data";
import Toast from "@/components/Toast";

type Product = typeof mockProducts[number];

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  out_of_stock: "bg-red-100 text-red-700",
  inactive: "bg-gray-100 text-gray-600",
};
const statusLabels: Record<string, string> = {
  active: "Active", out_of_stock: "Out of Stock", inactive: "Inactive",
};

const categories = ["All", ...Array.from(new Set(mockProducts.map((p) => p.category)))];

// Edit modal
function EditModal({ product, onClose, onSave }: { product: Product; onClose: () => void; onSave: () => void }) {
  const firstRef = useRef<HTMLInputElement>(null);
  useEffect(() => { firstRef.current?.focus(); }, []);
  const handleKey = (e: React.KeyboardEvent) => { if (e.key === "Escape") onClose(); };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="edit-modal-title" onKeyDown={handleKey}>
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" onClick={onClose} />
      <div className="relative bg-white rounded-t-2xl sm:rounded-2xl shadow-xl w-full sm:max-w-lg p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 id="edit-modal-title" className="text-base font-bold text-gray-900">Edit Product</h2>
          <button onClick={onClose} aria-label="Close edit product dialog" className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="edit-name" className="block text-xs font-medium text-gray-700 mb-1.5">Product Name</label>
            <input ref={firstRef} id="edit-name" type="text" defaultValue={product.name} className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="edit-price" className="block text-xs font-medium text-gray-700 mb-1.5">Selling Price (₹)</label>
              <input id="edit-price" type="number" defaultValue={product.price} min="0" className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label htmlFor="edit-mrp" className="block text-xs font-medium text-gray-700 mb-1.5">MRP (₹)</label>
              <input id="edit-mrp" type="number" defaultValue={product.mrp} min="0" className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="edit-stock" className="block text-xs font-medium text-gray-700 mb-1.5">Current Stock</label>
              <input id="edit-stock" type="number" defaultValue={product.stock} min="0" className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <label htmlFor="edit-status" className="block text-xs font-medium text-gray-700 mb-1.5">Status</label>
              <select id="edit-status" defaultValue={product.status} className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="edit-category" className="block text-xs font-medium text-gray-700 mb-1.5">Category</label>
            <input id="edit-category" type="text" defaultValue={product.category} className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
          <button onClick={onSave} className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors">Save Changes</button>
        </div>
      </div>
    </div>
  );
}

// Delete confirm modal
function DeleteModal({ product, onClose, onConfirm }: { product: Product; onClose: () => void; onConfirm: () => void }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { btnRef.current?.focus(); }, []);
  const handleKey = (e: React.KeyboardEvent) => { if (e.key === "Escape") onClose(); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title" onKeyDown={handleKey}>
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 text-center">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4" aria-hidden="true">
          <AlertTriangle className="w-6 h-6 text-red-500" />
        </div>
        <h2 id="delete-modal-title" className="text-base font-bold text-gray-900 mb-2">Delete Product?</h2>
        <p className="text-sm text-gray-500 mb-5">
          <strong>{product.name}</strong> will be permanently removed from your catalog. This cannot be undone.
        </p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
          <button ref={btnRef} onClick={onConfirm} className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-lg transition-colors">Delete</button>
        </div>
      </div>
    </div>
  );
}

// View detail panel (inline)
function ProductDetailPanel({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <tr aria-label={`Details for ${product.name}`}>
      <td colSpan={7} className="px-5 py-4 bg-green-50 border-b border-green-100">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
            {[
              { label: "Product ID", value: product.id },
              { label: "Unit", value: product.unit },
              { label: "Rating", value: `${product.rating} / 5 ★` },
              { label: "Total Sales", value: `${product.sales} units` },
              { label: "Selling Price", value: `₹${product.price}` },
              { label: "MRP", value: `₹${product.mrp}` },
              { label: "Discount", value: `${Math.round((1 - product.price / product.mrp) * 100)}% off` },
              { label: "Category", value: product.category },
            ].map((d) => (
              <div key={d.label}>
                <p className="text-xs text-gray-500">{d.label}</p>
                <p className="text-sm font-semibold text-gray-900 mt-0.5">{d.value}</p>
              </div>
            ))}
          </div>
          <button onClick={onClose} aria-label={`Close details for ${product.name}`} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-green-100 transition-colors shrink-0">
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [view, setView] = useState<"grid" | "table">("table");
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);
  const [viewProduct, setViewProduct] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const filtered = mockProducts.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || p.category === category;
    const matchStatus = status === "All" || p.status === status;
    return matchSearch && matchCat && matchStatus;
  });

  return (
    <div className="p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-500">{mockProducts.length} products listed</p>
        </div>
        <Link href="/products/add" className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors self-start sm:self-auto">
          <Plus className="w-4 h-4" aria-hidden="true" />
          Add Product
        </Link>
      </div>

      {/* Summary cards */}
      <section aria-label="Product summary" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Total Products", value: mockProducts.length, color: "text-gray-900" },
          { label: "Active", value: mockProducts.filter((p) => p.status === "active").length, color: "text-green-600" },
          { label: "Out of Stock", value: mockProducts.filter((p) => p.status === "out_of_stock").length, color: "text-red-500" },
          { label: "Avg Rating", value: (mockProducts.reduce((s, p) => s + p.rating, 0) / mockProducts.length).toFixed(1) + " ★", color: "text-yellow-500" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </section>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm" role="search" aria-label="Filter products">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
            <label htmlFor="product-search" className="sr-only">Search products</label>
            <input id="product-search" type="search" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          <label htmlFor="category-filter" className="sr-only">Filter by category</label>
          <select id="category-filter" value={category} onChange={(e) => setCategory(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-gray-700">
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <label htmlFor="status-filter" className="sr-only">Filter by status</label>
          <select id="status-filter" value={status} onChange={(e) => setStatus(e.target.value)} className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-gray-700">
            <option value="All">All Statuses</option>
            <option value="active">Active</option>
            <option value="out_of_stock">Out of Stock</option>
          </select>
          <div role="group" aria-label="View mode" className="flex border border-gray-200 rounded-lg overflow-hidden">
            <button onClick={() => setView("table")} aria-pressed={view === "table"} className={`px-3 py-2 text-sm font-medium transition-colors ${view === "table" ? "bg-green-50 text-green-700" : "bg-white text-gray-500 hover:bg-gray-50"}`}>Table</button>
            <button onClick={() => setView("grid")} aria-pressed={view === "grid"} className={`px-3 py-2 text-sm font-medium transition-colors ${view === "grid" ? "bg-green-50 text-green-700" : "bg-white text-gray-500 hover:bg-gray-50"}`}>Grid</button>
          </div>
        </div>
      </div>

      {/* Table view */}
      {view === "table" ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm" aria-label={`${filtered.length} products`}>
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th scope="col" className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                  <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                  <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <button className="flex items-center gap-1 hover:text-gray-700" aria-label="Sort by price">Price <ArrowUpDown className="w-3 h-3" aria-hidden="true" /></button>
                  </th>
                  <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    <button className="flex items-center gap-1 hover:text-gray-700" aria-label="Sort by stock">Stock <ArrowUpDown className="w-3 h-3" aria-hidden="true" /></button>
                  </th>
                  <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Sales</th>
                  <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((p) => (
                  <>
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center shrink-0" aria-hidden="true">
                            <Package className="w-5 h-5 text-green-500" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{p.name}</p>
                            <p className="text-xs text-gray-400">{p.id} · {p.unit}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5"><span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">{p.category}</span></td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-gray-900">₹{p.price}</p>
                        <p className="text-xs text-gray-400 line-through">₹{p.mrp}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className={`font-medium text-sm ${p.stock === 0 ? "text-red-500" : p.stock < 10 ? "text-orange-500" : "text-gray-900"}`} aria-label={`${p.stock} units in stock`}>{p.stock}</span>
                          <div className="w-14 h-1.5 bg-gray-100 rounded-full overflow-hidden" role="meter" aria-valuenow={p.stock} aria-valuemin={0} aria-valuemax={150} aria-label={`Stock: ${p.stock}/150`}>
                            <div className={`h-full rounded-full ${p.stock === 0 ? "bg-red-400" : p.stock < 10 ? "bg-orange-400" : "bg-green-400"}`} style={{ width: `${Math.min((p.stock / 150) * 100, 100)}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-gray-700 font-medium">{p.sales}</p>
                        <p className="text-xs text-yellow-500" aria-label={`Rating: ${p.rating} stars`}>{p.rating} ★</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[p.status]}`}>{statusLabels[p.status]}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1 justify-end">
                          <button onClick={() => setViewProduct(viewProduct === p.id ? null : p.id)} aria-label={viewProduct === p.id ? `Hide details for ${p.name}` : `View details for ${p.name}`} aria-expanded={viewProduct === p.id} className="p-1.5 rounded-md hover:bg-blue-50 text-gray-400 hover:text-blue-500 transition-colors">
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button onClick={() => setEditProduct(p)} aria-label={`Edit ${p.name}`} className="p-1.5 rounded-md hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                            <Edit2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button onClick={() => setDeleteProduct(p)} aria-label={`Delete ${p.name}`} className="p-1.5 rounded-md hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {viewProduct === p.id && <ProductDetailPanel key={`detail-${p.id}`} product={p} onClose={() => setViewProduct(null)} />}
                  </>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400" role="status">
              <Package className="w-10 h-10 mx-auto mb-2 opacity-30" aria-hidden="true" />
              <p className="text-sm">No products found</p>
            </div>
          )}
        </div>
      ) : (
        /* Grid view */
        <div role="list" aria-label="Products grid" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((p) => (
            <div key={p.id} role="listitem" className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
              <div className="h-32 bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center relative">
                <Package className="w-12 h-12 text-green-300" aria-hidden="true" />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button onClick={() => setEditProduct(p)} aria-label={`Edit ${p.name}`} className="p-1 rounded-md bg-white shadow text-gray-500 hover:text-gray-700"><Edit2 className="w-3 h-3" aria-hidden="true" /></button>
                  <button onClick={() => setDeleteProduct(p)} aria-label={`Delete ${p.name}`} className="p-1 rounded-md bg-white shadow text-gray-500 hover:text-red-500"><Trash2 className="w-3 h-3" aria-hidden="true" /></button>
                </div>
                <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[p.status]}`}>{statusLabels[p.status]}</span>
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                <p className="text-xs text-gray-400 mb-2">{p.category} · {p.unit}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-gray-900">₹{p.price}</span>
                    <span className="text-xs text-gray-400 line-through ml-1">₹{p.mrp}</span>
                  </div>
                  <span className="text-xs text-gray-500">Stock: <span className={p.stock === 0 ? "text-red-500 font-medium" : "text-gray-700 font-medium"}>{p.stock}</span></span>
                </div>
              </div>
            </div>
          ))}
          <Link href="/products/add" role="listitem" aria-label="Add new product" className="bg-white rounded-xl border-2 border-dashed border-gray-200 hover:border-green-400 flex flex-col items-center justify-center p-6 text-center transition-colors group min-h-[200px]">
            <div className="w-10 h-10 rounded-full bg-green-50 group-hover:bg-green-100 flex items-center justify-center mb-2 transition-colors" aria-hidden="true">
              <Plus className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm font-medium text-gray-600 group-hover:text-green-700">Add Product</p>
          </Link>
        </div>
      )}

      {/* Modals */}
      {editProduct && (
        <EditModal
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onSave={() => { setEditProduct(null); setToast(`${editProduct.name} updated successfully`); }}
        />
      )}
      {deleteProduct && (
        <DeleteModal
          product={deleteProduct}
          onClose={() => setDeleteProduct(null)}
          onConfirm={() => { setDeleteProduct(null); setToast(`${deleteProduct.name} deleted`); }}
        />
      )}

      <Toast message={toast} onClose={closeToast} />
    </div>
  );
}
