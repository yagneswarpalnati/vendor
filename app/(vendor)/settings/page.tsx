"use client";

import { useState, useCallback } from "react";
import { Store, Truck, Bell, Shield, CreditCard, Camera, Check } from "lucide-react";
import Toast from "@/components/Toast";

type Tab = "profile" | "business" | "delivery" | "notifications" | "security";

const tabs: { value: Tab; label: string; icon: React.ElementType }[] = [
  { value: "profile", label: "Store Profile", icon: Store },
  { value: "business", label: "Business Info", icon: CreditCard },
  { value: "delivery", label: "Delivery", icon: Truck },
  { value: "notifications", label: "Notifications", icon: Bell },
  { value: "security", label: "Security", icon: Shield },
];

function Toggle({ id, label, description, defaultChecked = true }: { id: string; label: string; description: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <div className="flex items-start justify-between py-4 border-b border-gray-100 last:border-0">
      <div className="flex-1 pr-4">
        <label htmlFor={id} className="text-sm font-medium text-gray-900 cursor-pointer">{label}</label>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
      </div>
      <button
        id={id}
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => setOn(!on)}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 mt-0.5 focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 ${on ? "bg-green-600" : "bg-gray-200"}`}
      >
        <span
          aria-hidden="true"
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${on ? "translate-x-5" : "translate-x-0"}`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const save = () => setToast("Settings saved successfully");

  return (
    <div className="p-4 sm:p-6 space-y-5">
      <h1 className="text-xl font-bold text-gray-900">Settings</h1>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Sidebar tabs */}
        <nav aria-label="Settings sections" className="lg:w-52 shrink-0">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            {tabs.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setActiveTab(value)}
                aria-current={activeTab === value ? "page" : undefined}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors border-b border-gray-50 last:border-0 ${
                  activeTab === value ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon className={`w-4 h-4 ${activeTab === value ? "text-green-600" : "text-gray-400"}`} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </nav>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Store Profile */}
          {activeTab === "profile" && (
            <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Store profile settings">
              <h2 className="text-sm font-semibold text-gray-900 mb-5">Store Profile</h2>
              {/* Logo */}
              <div className="flex items-center gap-4 mb-5 pb-5 border-b border-gray-100">
                <div className="w-16 h-16 rounded-xl bg-green-600 flex items-center justify-center text-white text-xl font-bold shrink-0" aria-hidden="true">FM</div>
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-1">Store Logo</p>
                  <label
                    htmlFor="logo-upload"
                    className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg text-xs text-gray-600 cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                    Upload Logo
                    <input id="logo-upload" type="file" accept="image/*" className="sr-only" aria-label="Upload store logo" />
                  </label>
                  <p className="text-xs text-gray-400 mt-1">PNG or JPG, max 2MB</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { id: "store-name", label: "Store Name", defaultValue: "Fresh Mart", type: "text" },
                  { id: "store-tagline", label: "Tagline", defaultValue: "Fresh groceries, delivered fast", type: "text" },
                  { id: "store-phone", label: "Phone Number", defaultValue: "+91 98765 43210", type: "tel" },
                  { id: "store-email", label: "Email", defaultValue: "freshmart@example.com", type: "email" },
                  { id: "store-address", label: "Store Address", defaultValue: "12, Market Road, Koramangala, Bangalore – 560034", type: "text" },
                  { id: "store-city", label: "City", defaultValue: "Bangalore", type: "text" },
                  { id: "store-pincode", label: "Pincode", defaultValue: "560034", type: "text" },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block text-xs font-medium text-gray-700 mb-1.5">{f.label}</label>
                    <input
                      id={f.id}
                      type={f.type}
                      defaultValue={f.defaultValue}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Business Info */}
          {activeTab === "business" && (
            <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Business information settings">
              <h2 className="text-sm font-semibold text-gray-900 mb-5">Business Information</h2>
              <div className="space-y-4">
                {[
                  { id: "biz-gstin", label: "GSTIN", defaultValue: "29ABCDE1234F1Z5", placeholder: "Enter your GST number" },
                  { id: "biz-fssai", label: "FSSAI License No.", defaultValue: "10018012000245", placeholder: "Enter FSSAI number" },
                  { id: "biz-pan", label: "PAN Number", defaultValue: "ABCDE1234F", placeholder: "Enter PAN" },
                  { id: "biz-year", label: "Year Established", defaultValue: "2020", placeholder: "e.g. 2020" },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block text-xs font-medium text-gray-700 mb-1.5">{f.label}</label>
                    <input
                      id={f.id}
                      type="text"
                      defaultValue={f.defaultValue}
                      placeholder={f.placeholder}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="biz-type" className="block text-xs font-medium text-gray-700 mb-1.5">Business Type</label>
                  <select id="biz-type" defaultValue="proprietorship" className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-gray-700">
                    <option value="proprietorship">Sole Proprietorship</option>
                    <option value="partnership">Partnership</option>
                    <option value="pvt_ltd">Private Limited</option>
                    <option value="llp">LLP</option>
                  </select>
                </div>
              </div>
            </section>
          )}

          {/* Delivery Settings */}
          {activeTab === "delivery" && (
            <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Delivery settings">
              <h2 className="text-sm font-semibold text-gray-900 mb-5">Delivery Settings</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: "del-radius", label: "Delivery Radius (km)", defaultValue: "5", type: "number" },
                    { id: "del-min-order", label: "Minimum Order (₹)", defaultValue: "99", type: "number" },
                    { id: "del-charge", label: "Delivery Charge (₹)", defaultValue: "29", type: "number" },
                    { id: "del-free-threshold", label: "Free Delivery Above (₹)", defaultValue: "299", type: "number" },
                    { id: "del-time", label: "Avg Delivery Time (min)", defaultValue: "10", type: "number" },
                    { id: "del-slots", label: "Max Daily Orders", defaultValue: "150", type: "number" },
                  ].map((f) => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="block text-xs font-medium text-gray-700 mb-1.5">{f.label}</label>
                      <input
                        id={f.id}
                        type={f.type}
                        defaultValue={f.defaultValue}
                        min="0"
                        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label htmlFor="del-store-hours" className="block text-xs font-medium text-gray-700 mb-1.5">Store Hours</label>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <label htmlFor="del-open" className="text-xs text-gray-500 mb-1 block">Opens</label>
                      <input id="del-open" type="time" defaultValue="07:00" className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                    </div>
                    <span className="text-gray-400 mt-5" aria-hidden="true">–</span>
                    <div className="flex-1">
                      <label htmlFor="del-close" className="text-xs text-gray-500 mb-1 block">Closes</label>
                      <input id="del-close" type="time" defaultValue="23:00" className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Notification preferences">
              <h2 className="text-sm font-semibold text-gray-900 mb-2">Notification Preferences</h2>
              <p className="text-xs text-gray-500 mb-4">Choose how you'd like to be notified about activity.</p>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Orders</p>
                <Toggle id="notif-new-order" label="New Order Received" description="Get notified instantly when a new order comes in" />
                <Toggle id="notif-order-cancel" label="Order Cancellation" description="Alert when a customer cancels an order" />
                <Toggle id="notif-order-return" label="Return Request" description="Notify when a customer requests a return" defaultChecked={false} />
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Inventory</p>
                <Toggle id="notif-low-stock" label="Low Stock Alert" description="Notify when stock falls below your set threshold" />
                <Toggle id="notif-out-stock" label="Out of Stock Alert" description="Immediate alert when a product runs out" />
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Finance</p>
                <Toggle id="notif-settlement" label="Settlement Processed" description="Notify when weekly payment is processed" />
                <Toggle id="notif-promo" label="Promotion Performance" description="Weekly summary of your active promotions" defaultChecked={false} />
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Channels</p>
                <Toggle id="notif-sms" label="SMS Notifications" description="Receive alerts via SMS on your registered number" />
                <Toggle id="notif-email" label="Email Notifications" description="Receive detailed reports and alerts via email" />
                <Toggle id="notif-push" label="Push Notifications" description="Browser push notifications for real-time alerts" defaultChecked={false} />
              </div>
            </section>
          )}

          {/* Security */}
          {activeTab === "security" && (
            <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-5" aria-label="Security settings">
              <div>
                <h2 className="text-sm font-semibold text-gray-900 mb-4">Change Password</h2>
                <div className="space-y-3">
                  {[
                    { id: "sec-current", label: "Current Password" },
                    { id: "sec-new", label: "New Password" },
                    { id: "sec-confirm", label: "Confirm New Password" },
                  ].map((f) => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="block text-xs font-medium text-gray-700 mb-1.5">{f.label}</label>
                      <input
                        id={f.id}
                        type="password"
                        placeholder="••••••••"
                        className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  ))}
                  <button
                    onClick={() => setToast("Password updated successfully")}
                    className="mt-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
                  >
                    Update Password
                  </button>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Two-Factor Authentication</h3>
                <p className="text-xs text-gray-500 mb-3">Add an extra layer of security using SMS OTP on every login.</p>
                <Toggle id="sec-2fa" label="Enable 2FA via SMS" description="You'll receive a one-time code each time you log in" defaultChecked={false} />
              </div>
              <div className="border-t border-gray-100 pt-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Active Sessions</h3>
                <div className="space-y-3 mt-3">
                  {[
                    { device: "Chrome on Windows", location: "Bangalore, IN", current: true, time: "Now" },
                    { device: "Safari on iPhone", location: "Bangalore, IN", current: false, time: "2 days ago" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-xs font-medium text-gray-800">{s.device}</p>
                        <p className="text-xs text-gray-400">{s.location} · {s.time}</p>
                      </div>
                      {s.current ? (
                        <span className="text-xs font-medium text-green-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          This device
                        </span>
                      ) : (
                        <button
                          onClick={() => setToast("Session revoked")}
                          className="text-xs font-medium text-red-500 hover:underline"
                          aria-label={`Revoke session: ${s.device}`}
                        >
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Save button */}
          {activeTab !== "security" && (
            <div className="flex justify-end gap-3">
              <button className="px-4 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Discard
              </button>
              <button
                onClick={save}
                className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>

      <Toast message={toast} onClose={closeToast} />
    </div>
  );
}
