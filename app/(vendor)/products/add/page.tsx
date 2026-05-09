"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, Plus, X, Info, Package } from "lucide-react";

const categories = ["Dairy", "Bakery", "Fruits", "Vegetables", "Meat & Seafood", "Beverages", "Breakfast", "Dry Fruits", "Oils & Ghee", "Snacks", "Personal Care", "Household"];
const units = ["piece", "pack", "kg", "g", "L", "mL", "dozen", "pair", "box", "bottle", "can", "jar"];

export default function AddProductPage() {
  const [tags, setTags] = useState<string[]>(["organic", "fresh"]);
  const [tagInput, setTagInput] = useState("");

  const addTag = () => {
    const t = tagInput.trim();
    if (t && !tags.includes(t)) {
      setTags([...tags, t]);
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => setTags(tags.filter((t) => t !== tag));

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/products"
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          aria-label="Back to products"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Add New Product</h1>
          <p className="text-sm text-gray-500">Fill in the details to list your product</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left: Main info */}
        <div className="xl:col-span-2 space-y-5">
          {/* Basic info */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Basic product information">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="product-name" className="block text-xs font-medium text-gray-700 mb-1.5">
                  Product Name <span aria-hidden="true" className="text-red-500">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <input
                  id="product-name"
                  type="text"
                  placeholder="e.g. Fresh Whole Milk"
                  required
                  aria-required="true"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="product-category" className="block text-xs font-medium text-gray-700 mb-1.5">
                    Category <span aria-hidden="true" className="text-red-500">*</span>
                    <span className="sr-only">(required)</span>
                  </label>
                  <select
                    id="product-category"
                    required
                    aria-required="true"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-gray-700"
                  >
                    <option value="">Select category</option>
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="product-subcategory" className="block text-xs font-medium text-gray-700 mb-1.5">
                    Sub-category
                  </label>
                  <input
                    id="product-subcategory"
                    type="text"
                    placeholder="e.g. Full Cream"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="product-description" className="block text-xs font-medium text-gray-700 mb-1.5">
                  Description
                </label>
                <textarea
                  id="product-description"
                  rows={3}
                  placeholder="Describe your product — freshness, source, key benefits..."
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                />
              </div>

              {/* Tags */}
              <div>
                <label htmlFor="product-tag-input" className="block text-xs font-medium text-gray-700 mb-1.5">
                  Tags
                </label>
                <div
                  className="flex flex-wrap gap-2 p-2.5 border border-gray-200 rounded-lg min-h-[44px]"
                  role="group"
                  aria-label="Product tags"
                >
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        aria-label={`Remove tag: ${tag}`}
                        className="hover:text-green-900 transition-colors"
                      >
                        <X className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                  <input
                    id="product-tag-input"
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                    placeholder="Type and press Enter..."
                    aria-label="Add new tag"
                    className="outline-none text-xs text-gray-600 placeholder-gray-400 min-w-[120px] flex-1 bg-transparent"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1" id="tag-hint">Press Enter to add a tag</p>
              </div>
            </div>
          </section>

          {/* Product images */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Product images">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Product Images</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              <label
                htmlFor="image-upload-primary"
                className="aspect-square border-2 border-dashed border-gray-200 hover:border-green-400 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-green-50 transition-colors group"
                aria-label="Upload primary product image"
              >
                <Upload className="w-6 h-6 text-gray-300 group-hover:text-green-500 mb-1" aria-hidden="true" />
                <span className="text-xs text-gray-400 group-hover:text-green-600 text-center px-1">Add photo</span>
                <input
                  id="image-upload-primary"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only"
                  aria-describedby="image-hint"
                />
              </label>
              {[1, 2, 3].map((i) => (
                <label
                  key={i}
                  htmlFor={`image-upload-${i}`}
                  className="aspect-square border-2 border-dashed border-gray-100 rounded-xl flex items-center justify-center cursor-pointer hover:border-gray-200 transition-colors"
                  aria-label={`Upload additional image ${i}`}
                >
                  <Plus className="w-5 h-5 text-gray-200" aria-hidden="true" />
                  <input id={`image-upload-${i}`} type="file" accept="image/*" className="sr-only" />
                </label>
              ))}
            </div>
            <p id="image-hint" className="text-xs text-gray-400 mt-3">
              Up to 4 images. First image is the main photo. Recommended: 1000×1000px, JPG or PNG.
            </p>
          </section>

          {/* Additional details */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Additional product details">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Additional Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { id: "product-brand", label: "Brand", placeholder: "e.g. Amul, Britannia" },
                { id: "product-origin", label: "Country of Origin", placeholder: "India", defaultValue: "India" },
                { id: "product-shelf-life", label: "Shelf Life", placeholder: "e.g. 7 days, 6 months" },
                { id: "product-storage", label: "Storage", placeholder: "e.g. Refrigerate at 4°C" },
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="block text-xs font-medium text-gray-700 mb-1.5">{f.label}</label>
                  <input
                    id={f.id}
                    type="text"
                    placeholder={f.placeholder}
                    defaultValue={f.defaultValue}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Pricing, stock, status */}
        <div className="space-y-5">
          {/* Pricing */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Product pricing">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Pricing</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="product-price" className="block text-xs font-medium text-gray-700 mb-1.5">
                  Selling Price (₹) <span aria-hidden="true" className="text-red-500">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium" aria-hidden="true">₹</span>
                  <input
                    id="product-price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                    aria-required="true"
                    className="w-full pl-7 pr-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="product-mrp" className="block text-xs font-medium text-gray-700 mb-1.5">
                  MRP (₹) <span aria-hidden="true" className="text-red-500">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium" aria-hidden="true">₹</span>
                  <input
                    id="product-mrp"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                    aria-required="true"
                    className="w-full pl-7 pr-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg flex items-start gap-2" role="note">
                <Info className="w-4 h-4 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs text-green-700">Selling price must be ≤ MRP. Platform commission of ~15% applies.</p>
              </div>
            </div>
          </section>

          {/* Stock & Unit */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Stock and unit information">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Stock &amp; Unit</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  Unit / Pack Size <span aria-hidden="true" className="text-red-500">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <div className="flex gap-2">
                  <label htmlFor="unit-size" className="sr-only">Unit size number</label>
                  <input
                    id="unit-size"
                    type="number"
                    min="0"
                    placeholder="500"
                    className="flex-1 px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <label htmlFor="unit-type" className="sr-only">Unit type</label>
                  <select
                    id="unit-type"
                    className="px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-gray-700"
                  >
                    {units.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="product-stock" className="block text-xs font-medium text-gray-700 mb-1.5">
                  Opening Stock <span aria-hidden="true" className="text-red-500">*</span>
                  <span className="sr-only">(required)</span>
                </label>
                <input
                  id="product-stock"
                  type="number"
                  min="0"
                  placeholder="0"
                  required
                  aria-required="true"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label htmlFor="product-threshold" className="block text-xs font-medium text-gray-700 mb-1.5">
                  Low Stock Alert Threshold
                </label>
                <input
                  id="product-threshold"
                  type="number"
                  min="0"
                  placeholder="10"
                  aria-describedby="threshold-hint"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <p id="threshold-hint" className="text-xs text-gray-400 mt-1">
                  You&apos;ll be alerted when stock drops below this
                </p>
              </div>
            </div>
          </section>

          {/* Visibility */}
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Product visibility">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Visibility</h2>
            <fieldset>
              <legend className="sr-only">Product visibility status</legend>
              <div className="space-y-3">
                {[
                  { value: "active", label: "Active", desc: "Visible to customers" },
                  { value: "inactive", label: "Inactive", desc: "Hidden from catalog" },
                  { value: "draft", label: "Draft", desc: "Save for later" },
                ].map((opt) => (
                  <label key={opt.value} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="product-status"
                      value={opt.value}
                      defaultChecked={opt.value === "active"}
                      className="accent-green-600 w-4 h-4"
                    />
                    <span className="text-sm text-gray-700">
                      <strong className="font-medium">{opt.label}</strong>
                      {" — "}
                      <span className="text-gray-500">{opt.desc}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </section>

          {/* Submit */}
          <div className="space-y-2">
            <button
              type="submit"
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <Package className="w-4 h-4" aria-hidden="true" />
              Publish Product
            </button>
            <button
              type="button"
              className="w-full py-3 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors"
            >
              Save as Draft
            </button>
            <Link
              href="/products"
              className="w-full py-3 text-gray-400 text-sm text-center block hover:text-gray-600 transition-colors"
            >
              Cancel
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
