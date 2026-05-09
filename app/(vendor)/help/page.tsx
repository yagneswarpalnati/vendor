"use client";

import { useState, useCallback } from "react";
import { Search, ChevronDown, MessageSquare, FileText, Video, Phone, Mail, ExternalLink, CheckCircle } from "lucide-react";
import Toast from "@/components/Toast";

const faqs = [
  {
    category: "Getting Started",
    questions: [
      { q: "How do I add my first product?", a: "Go to Products → Add Product. Fill in the product name, category, selling price, MRP, and opening stock. Add at least one photo, then click Publish. Your product will be visible to customers immediately." },
      { q: "How does the platform commission work?", a: "The platform charges a 15% commission on your selling price per order. So if your product sells for ₹100, you receive ₹85. Commissions are deducted automatically during settlement every 7 days." },
      { q: "When will my store go live?", a: "Your store is live the moment you activate it. Make sure your store status shows 'Open' in the header. You can toggle it any time from Settings → Delivery to pause incoming orders." },
    ],
  },
  {
    category: "Orders & Fulfillment",
    questions: [
      { q: "What happens when I receive an order?", a: "You'll get an instant notification (SMS/email/push based on your preferences). The order appears in Orders → Pending. You must prepare and hand over the order to the delivery partner within 5 minutes for 10-minute delivery commitments." },
      { q: "How do I handle order cancellations?", a: "Customers can cancel before the order is picked up. Cancelled orders appear in Orders → Cancelled. If the cancellation is caused by stock unavailability on your end, it may affect your store rating. Keep inventory updated to prevent this." },
      { q: "What is the return policy I must follow?", a: "Fresh items (dairy, fruits, vegetables) must be refunded immediately if the customer reports them as damaged or incorrect. Packaged items can follow a 24-hour return window. All returns are managed through the platform — you don't need to handle logistics." },
    ],
  },
  {
    category: "Inventory & Stock",
    questions: [
      { q: "How do I prevent stockouts?", a: "Set a low-stock alert threshold for each product (recommended: 2× your daily average sales). You'll get notified when stock dips below that. Update stock daily or use the Bulk Update feature to import stock levels via CSV." },
      { q: "Can I pause a product temporarily?", a: "Yes. Go to Products, click Edit on the product, and set the status to Inactive. The product disappears from the customer catalog but is retained in your listings. Re-activate it anytime." },
      { q: "How do I add stock after selling out?", a: "Go to Inventory, find the product, and click Update next to it. Enter the new stock quantity and save. If you're restocking many items, use Bulk Update to upload a CSV with all updated quantities at once." },
    ],
  },
  {
    category: "Payments & Settlements",
    questions: [
      { q: "How often are settlements paid?", a: "Settlements run on a 7-day cycle (Monday to Sunday). The net payout is transferred to your registered bank account every Friday for the previous week's sales, after deducting platform commission." },
      { q: "Why is my settlement amount lower than expected?", a: "Settlement amount = Gross sales − Platform commission (15%) − Any returns or adjustments. Check the Settlements page for a full breakdown. Download the invoice for itemised details." },
      { q: "How do I update my bank account?", a: "Go to Settings → (currently handled by your account manager). For security, bank account changes require re-verification via OTP and document upload. Contact support to initiate this." },
    ],
  },
  {
    category: "Promotions",
    questions: [
      { q: "Do promotions reduce my earnings?", a: "Yes — when you offer a discount, the platform's 15% commission is calculated on the discounted price, not the original price. Plan your promotions so the discounted price still covers your costs after commission." },
      { q: "How do I create a flash sale?", a: "Go to Promotions → Create Promotion → Flash Sale. Set the discount percentage, select applicable products, and choose start/end date and time. Flash sales show as highlighted on the customer app." },
    ],
  },
];

const quickLinks = [
  { icon: FileText, title: "Seller Policy", desc: "Platform rules and guidelines" },
  { icon: Video, title: "Tutorial Videos", desc: "Step-by-step video guides" },
  { icon: MessageSquare, title: "Chat Support", desc: "Live chat with your account manager" },
  { icon: Phone, title: "Call Support", desc: "Mon–Sat, 9 AM – 9 PM" },
];

export default function HelpPage() {
  const [search, setSearch] = useState("");
  const [openIndices, setOpenIndices] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const toggleFaq = (key: string) => {
    const next = new Set(openIndices);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setOpenIndices(next);
  };

  const filteredFaqs = faqs.map((cat) => ({
    ...cat,
    questions: cat.questions.filter(
      (q) => !search || q.q.toLowerCase().includes(search.toLowerCase()) || q.a.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((cat) => cat.questions.length > 0);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Hero */}
      <div className="bg-green-600 rounded-2xl p-6 text-white text-center">
        <h1 className="text-xl font-bold mb-2">How can we help?</h1>
        <p className="text-green-200 text-sm mb-4">Search our knowledge base or browse categories below</p>
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
          <label htmlFor="faq-search" className="sr-only">Search help articles</label>
          <input
            id="faq-search"
            type="search"
            placeholder="e.g. how to add a product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-white"
          />
        </div>
      </div>

      {/* Quick links */}
      <section aria-label="Quick support links">
        <h2 className="text-sm font-semibold text-gray-900 mb-3">Quick Links</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickLinks.map((l) => (
            <button
              key={l.title}
              onClick={() => setToast(`Opening: ${l.title}`)}
              className="bg-white rounded-xl border border-gray-100 p-4 text-left hover:shadow-md transition-shadow group"
              aria-label={`${l.title}: ${l.desc}`}
            >
              <l.icon className="w-6 h-6 text-green-600 mb-2 group-hover:scale-110 transition-transform" aria-hidden="true" />
              <p className="text-sm font-semibold text-gray-900">{l.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">{l.desc}</p>
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FAQ */}
        <section className="lg:col-span-2 space-y-5" aria-label="Frequently asked questions">
          <h2 className="text-sm font-semibold text-gray-900">
            {search ? `Results for "${search}"` : "Frequently Asked Questions"}
          </h2>
          {filteredFaqs.length === 0 && (
            <div className="bg-white rounded-xl border border-gray-100 p-8 text-center text-gray-400">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-30" aria-hidden="true" />
              <p className="text-sm">No articles found for &quot;{search}&quot;</p>
              <button onClick={() => setSearch("")} className="text-xs text-green-600 hover:underline mt-2">Clear search</button>
            </div>
          )}
          {filteredFaqs.map((cat) => (
            <div key={cat.category} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <h3 className="px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-50 border-b border-gray-100">
                {cat.category}
              </h3>
              {cat.questions.map((faq, qi) => {
                const key = `${cat.category}-${qi}`;
                const isOpen = openIndices.has(key);
                return (
                  <div key={qi} className="border-b border-gray-50 last:border-0">
                    <button
                      onClick={() => toggleFaq(key)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${key}`}
                      className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors group"
                    >
                      <span className="text-sm font-medium text-gray-900 pr-4">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-answer-${key}`}
                        role="region"
                        aria-label={faq.q}
                        className="px-5 pb-4 text-sm text-gray-600 leading-relaxed"
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </section>

        {/* Contact form */}
        <section className="space-y-4" aria-label="Contact support">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Contact Support</h2>
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" aria-hidden="true" />
                <p className="text-sm font-semibold text-gray-900">Message Sent!</p>
                <p className="text-xs text-gray-500 mt-1">We'll respond within 4 business hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs text-green-600 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); setToast("Support ticket submitted — we'll respond within 4 hours"); }}
                className="space-y-3"
                aria-label="Support contact form"
              >
                <div>
                  <label htmlFor="support-subject" className="block text-xs font-medium text-gray-700 mb-1.5">Subject</label>
                  <select
                    id="support-subject"
                    required
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-gray-700"
                  >
                    <option value="">Select a topic</option>
                    <option>Order Issue</option>
                    <option>Payment / Settlement</option>
                    <option>Product Listing</option>
                    <option>Account Access</option>
                    <option>Technical Problem</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="support-message" className="block text-xs font-medium text-gray-700 mb-1.5">Message</label>
                  <textarea
                    id="support-message"
                    rows={4}
                    required
                    placeholder="Describe your issue in detail..."
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                  />
                </div>
                <div>
                  <label htmlFor="support-priority" className="block text-xs font-medium text-gray-700 mb-1.5">Priority</label>
                  <select
                    id="support-priority"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white text-gray-700"
                  >
                    <option>Normal</option>
                    <option>Urgent</option>
                    <option>Critical</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-3">
            <h3 className="text-sm font-semibold text-gray-900">Other ways to reach us</h3>
            {[
              { icon: Phone, label: "Call us", value: "+91 1800-XXX-XXXX", desc: "Mon–Sat, 9 AM – 9 PM" },
              { icon: Mail, label: "Email us", value: "vendor-support@mart.in", desc: "Response within 4 hours" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0" aria-hidden="true">
                  <c.icon className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-800">{c.value}</p>
                  <p className="text-xs text-gray-400">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Toast message={toast} onClose={closeToast} />
    </div>
  );
}
