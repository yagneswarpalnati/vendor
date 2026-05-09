export const mockProducts = [
  { id: "P001", name: "Fresh Whole Milk", category: "Dairy", price: 68, mrp: 75, stock: 142, unit: "1L", status: "active", sales: 430, rating: 4.7 },
  { id: "P002", name: "Brown Bread Loaf", category: "Bakery", price: 45, mrp: 50, stock: 8, unit: "400g", status: "active", sales: 310, rating: 4.5 },
  { id: "P003", name: "Bananas (Dozen)", category: "Fruits", price: 55, mrp: 60, stock: 0, unit: "12 pcs", status: "out_of_stock", sales: 280, rating: 4.6 },
  { id: "P004", name: "Baby Spinach", category: "Vegetables", price: 35, mrp: 40, stock: 45, unit: "200g", status: "active", sales: 195, rating: 4.4 },
  { id: "P005", name: "Greek Yogurt", category: "Dairy", price: 89, mrp: 99, stock: 5, unit: "400g", status: "active", sales: 167, rating: 4.8 },
  { id: "P006", name: "Orange Juice", category: "Beverages", price: 120, mrp: 135, stock: 62, unit: "1L", status: "active", sales: 143, rating: 4.3 },
  { id: "P007", name: "Rolled Oats", category: "Breakfast", price: 175, mrp: 199, stock: 33, unit: "500g", status: "active", sales: 122, rating: 4.6 },
  { id: "P008", name: "Roasted Almonds", category: "Dry Fruits", price: 299, mrp: 349, stock: 18, unit: "250g", status: "active", sales: 98, rating: 4.9 },
  { id: "P009", name: "Extra Virgin Olive Oil", category: "Oils & Ghee", price: 449, mrp: 499, stock: 0, unit: "500ml", status: "out_of_stock", sales: 76, rating: 4.7 },
  { id: "P010", name: "Multigrain Biscuits", category: "Snacks", price: 55, mrp: 60, stock: 88, unit: "150g", status: "active", sales: 215, rating: 4.2 },
];

export const mockOrders = [
  { id: "ORD-2847", customer: "Priya S.", items: ["Fresh Whole Milk x2", "Brown Bread Loaf x1"], total: 181, status: "delivered", date: "2026-05-09 14:22", address: "Koramangala, Bangalore" },
  { id: "ORD-2846", customer: "Rohan M.", items: ["Greek Yogurt x1", "Rolled Oats x1"], total: 264, status: "processing", date: "2026-05-09 13:45", address: "Indiranagar, Bangalore" },
  { id: "ORD-2845", customer: "Anika T.", items: ["Bananas x1", "Baby Spinach x2"], total: 125, status: "pending", date: "2026-05-09 13:10", address: "HSR Layout, Bangalore" },
  { id: "ORD-2844", customer: "Suresh K.", items: ["Roasted Almonds x1", "Orange Juice x1"], total: 419, status: "delivered", date: "2026-05-09 12:33", address: "Whitefield, Bangalore" },
  { id: "ORD-2843", customer: "Meera V.", items: ["Extra Virgin Olive Oil x1"], total: 449, status: "cancelled", date: "2026-05-09 11:58", address: "JP Nagar, Bangalore" },
  { id: "ORD-2842", customer: "Arjun N.", items: ["Multigrain Biscuits x3", "Fresh Whole Milk x1"], total: 233, status: "delivered", date: "2026-05-09 11:20", address: "Marathahalli, Bangalore" },
  { id: "ORD-2841", customer: "Divya P.", items: ["Brown Bread Loaf x2", "Greek Yogurt x2"], total: 268, status: "processing", date: "2026-05-09 10:45", address: "Sarjapur, Bangalore" },
  { id: "ORD-2840", customer: "Karan J.", items: ["Orange Juice x2", "Rolled Oats x1"], total: 415, status: "delivered", date: "2026-05-09 10:05", address: "Electronic City, Bangalore" },
  { id: "ORD-2839", customer: "Lakshmi R.", items: ["Roasted Almonds x2"], total: 598, status: "pending", date: "2026-05-09 09:30", address: "BTM Layout, Bangalore" },
  { id: "ORD-2838", customer: "Vivek G.", items: ["Baby Spinach x1", "Multigrain Biscuits x2"], total: 145, status: "delivered", date: "2026-05-09 09:00", address: "Jayanagar, Bangalore" },
];

export const revenueData = [
  { day: "Mon", revenue: 8420, orders: 22 },
  { day: "Tue", revenue: 9150, orders: 27 },
  { day: "Wed", revenue: 7890, orders: 19 },
  { day: "Thu", revenue: 11200, orders: 31 },
  { day: "Fri", revenue: 13450, orders: 38 },
  { day: "Sat", revenue: 15800, orders: 44 },
  { day: "Sun", revenue: 12300, orders: 35 },
];

export const categoryData = [
  { name: "Dairy", value: 32, color: "#16a34a" },
  { name: "Bakery", value: 18, color: "#22c55e" },
  { name: "Fruits", value: 14, color: "#86efac" },
  { name: "Vegetables", value: 12, color: "#f97316" },
  { name: "Beverages", value: 10, color: "#fb923c" },
  { name: "Others", value: 14, color: "#d1d5db" },
];

export const monthlyRevenue = [
  { month: "Dec", revenue: 285000 },
  { month: "Jan", revenue: 310000 },
  { month: "Feb", revenue: 295000 },
  { month: "Mar", revenue: 340000 },
  { month: "Apr", revenue: 388000 },
  { month: "May", revenue: 78210 },
];

export const mockSettlements = [
  { id: "STL-1045", period: "May 1–7, 2026", orders: 156, grossAmount: 48250, commission: 7237, netAmount: 41013, status: "paid", paidOn: "2026-05-09" },
  { id: "STL-1044", period: "Apr 24–30, 2026", orders: 142, grossAmount: 43890, commission: 6583, netAmount: 37307, status: "paid", paidOn: "2026-05-02" },
  { id: "STL-1043", period: "Apr 17–23, 2026", orders: 138, grossAmount: 41200, commission: 6180, netAmount: 35020, status: "paid", paidOn: "2026-04-25" },
  { id: "STL-1042", period: "Apr 10–16, 2026", orders: 161, grossAmount: 50340, commission: 7551, netAmount: 42789, status: "paid", paidOn: "2026-04-18" },
  { id: "STL-1041", period: "Apr 3–9, 2026", orders: 129, grossAmount: 38750, commission: 5812, netAmount: 32938, status: "paid", paidOn: "2026-04-11" },
  { id: "STL-1040", period: "Mar 27–Apr 2, 2026", orders: 144, grossAmount: 44600, commission: 6690, netAmount: 37910, status: "paid", paidOn: "2026-04-04" },
];

export const mockPromotions = [
  { id: "PROMO-021", name: "Weekend Fresh Deal", type: "discount", discount: 15, products: 4, status: "active", startDate: "2026-05-09", endDate: "2026-05-11", orders: 28, revenue: 4250 },
  { id: "PROMO-020", name: "Buy 2 Get 10% Off", type: "bogo", discount: 10, products: 6, status: "active", startDate: "2026-05-05", endDate: "2026-05-15", orders: 61, revenue: 9800 },
  { id: "PROMO-019", name: "Dairy Bonanza", type: "discount", discount: 20, products: 3, status: "ended", startDate: "2026-04-20", endDate: "2026-04-30", orders: 182, revenue: 22400 },
  { id: "PROMO-018", name: "Healthy Snacks Sale", type: "discount", discount: 12, products: 5, status: "ended", startDate: "2026-04-10", endDate: "2026-04-20", orders: 143, revenue: 16750 },
];

export const inventoryAlerts = [
  { id: "P002", name: "Brown Bread Loaf", category: "Bakery", stock: 8, threshold: 20, unit: "400g" },
  { id: "P005", name: "Greek Yogurt", category: "Dairy", stock: 5, threshold: 15, unit: "400g" },
  { id: "P008", name: "Roasted Almonds", category: "Dry Fruits", stock: 18, threshold: 25, unit: "250g" },
];
