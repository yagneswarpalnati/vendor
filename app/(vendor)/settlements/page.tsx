import { Download, CreditCard, TrendingUp, Clock, CheckCircle2 } from "lucide-react";
import { mockSettlements } from "@/lib/mock-data";

export default function SettlementsPage() {
  const totalPaid = mockSettlements.filter((s) => s.status === "paid").reduce((sum, s) => sum + s.netAmount, 0);
  const pending = 41013;
  const thisMonth = mockSettlements.slice(0, 2).reduce((sum, s) => sum + s.netAmount, 0);
  const totalCommission = mockSettlements.reduce((sum, s) => sum + s.commission, 0);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Settlements</h1>
          <p className="text-sm text-gray-500">Your earnings and payment history</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors self-start"
          aria-label="Download settlement report as PDF"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Download Report
        </button>
      </div>

      {/* Summary cards */}
      <section aria-label="Settlement summary" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Next Payout", value: `₹${pending.toLocaleString()}`, sub: "Expected May 16", icon: CreditCard, color: "text-green-600", bg: "bg-green-50", highlight: true },
          { label: "Paid This Month", value: `₹${thisMonth.toLocaleString()}`, sub: "2 settlements", icon: CheckCircle2, color: "text-blue-600", bg: "bg-blue-50", highlight: false },
          { label: "Total Earned", value: `₹${(totalPaid / 100000).toFixed(2)}L`, sub: "All time net", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50", highlight: false },
          { label: "Commission Paid", value: `₹${totalCommission.toLocaleString()}`, sub: "~15% platform fee", icon: Clock, color: "text-orange-600", bg: "bg-orange-50", highlight: false },
        ].map((s) => (
          <div
            key={s.label}
            className={`rounded-xl border p-4 shadow-sm ${s.highlight ? "bg-green-600 border-green-600" : "bg-white border-gray-100"}`}
          >
            <div className="flex items-start justify-between">
              <p className={`text-xs font-medium ${s.highlight ? "text-green-200" : "text-gray-500"}`}>{s.label}</p>
              <div className={`${s.highlight ? "bg-green-500" : s.bg} rounded-lg p-1.5`} aria-hidden="true">
                <s.icon className={`w-4 h-4 ${s.highlight ? "text-white" : s.color}`} />
              </div>
            </div>
            <p className={`text-2xl font-bold mt-2 ${s.highlight ? "text-white" : "text-gray-900"}`}>{s.value}</p>
            <p className={`text-xs mt-1 ${s.highlight ? "text-green-200" : "text-gray-400"}`}>{s.sub}</p>
          </div>
        ))}
      </section>

      {/* How settlements work */}
      <section
        className="bg-blue-50 border border-blue-100 rounded-xl p-4"
        aria-label="How settlements work"
      >
        <h2 className="text-sm font-semibold text-blue-800 mb-3">How Settlements Work</h2>
        <ol className="flex flex-col sm:flex-row gap-3" aria-label="Settlement process steps">
          {[
            "Orders are fulfilled and delivered",
            "7-day settlement cycle closes",
            "Platform deducts 15% commission",
            "Net amount transferred to your bank",
          ].map((text, i) => (
            <li key={i} className="flex items-center gap-2 flex-1">
              <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0" aria-hidden="true">
                {i + 1}
              </div>
              <p className="text-xs text-blue-700">{text}</p>
              {i < 3 && <span className="text-blue-300 hidden sm:block" aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>
      </section>

      {/* Settlement history */}
      <section aria-label="Settlement history" className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">Settlement History</h2>
          <span className="text-xs text-gray-400">{mockSettlements.length} settlements</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm" aria-label="Past settlements">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th scope="col" className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Settlement ID</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Period</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Orders</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Gross</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Commission</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Net Paid</th>
                <th scope="col" className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockSettlements.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-900 text-xs">{s.id}</p>
                    <time className="text-xs text-gray-400 mt-0.5 block" dateTime={s.paidOn}>Paid {s.paidOn}</time>
                  </td>
                  <td className="px-4 py-4 text-xs text-gray-700">{s.period}</td>
                  <td className="px-4 py-4 text-xs text-gray-700">{s.orders} orders</td>
                  <td className="px-4 py-4 text-xs text-gray-700">₹{s.grossAmount.toLocaleString()}</td>
                  <td className="px-4 py-4">
                    <span className="text-xs text-red-500" aria-label={`Commission: ₹${s.commission.toLocaleString()}`}>
                      −₹{s.commission.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-bold text-gray-900 text-sm">₹{s.netAmount.toLocaleString()}</p>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      Paid
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      aria-label={`Download invoice for settlement ${s.id}`}
                      className="text-xs font-medium text-green-600 hover:text-green-700 hover:underline flex items-center gap-1 ml-auto"
                    >
                      <Download className="w-3 h-3" aria-hidden="true" />
                      Invoice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bank account info */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-5" aria-label="Bank account details">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-900">Bank Account</h2>
          <button
            className="text-xs font-medium text-green-600 hover:underline"
            aria-label="Edit bank account details"
          >
            Edit
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0" aria-hidden="true">
            <CreditCard className="w-6 h-6 text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">HDFC Bank ending in 4821</p>
            <p className="text-xs text-gray-500">IFSC: HDFC0001234 · Savings Account</p>
          </div>
          <span className="ml-auto px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Verified</span>
        </div>
      </section>
    </div>
  );
}
