

export const orders = [
  { _id: "o001", name: "Laptop Order", items: [{ product: "Dell XPS 13", qty: 2, price: 75000 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-20T11:00:00Z" },
  { _id: "o002", name: "Phone Order", items: [{ product: "iPhone 15 Pro", qty: 1, price: 125000 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-21T14:30:00Z" },
  { _id: "o003", name: "Furniture", items: [{ product: "Office Chair", qty: 10, price: 4000 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-22T10:00:00Z" },
  { _id: "o004", name: "Stationery", items: [{ product: "Pens", qty: 200, price: 20 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-23T09:45:00Z" },
  { _id: "o005", name: "Clothes", items: [{ product: "T-shirts", qty: 50, price: 300 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-23T13:00:00Z" },
  { _id: "o006", name: "Groceries", items: [{ product: "Rice 25kg", qty: 4, price: 1800 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-24T12:15:00Z" },
  { _id: "o007", name: "Shoes", items: [{ product: "Nike AirMax", qty: 3, price: 6500 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-25T10:00:00Z" },
  { _id: "o008", name: "Electronics", items: [{ product: "Samsung TV 55in", qty: 2, price: 34000 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-25T16:30:00Z" },
  { _id: "o009", name: "Kitchen Items", items: [{ product: "Blender", qty: 5, price: 3200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-26T09:00:00Z" },
  { _id: "o010", name: "School Supplies", items: [{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-26T15:00:00Z" },
  { _id: "o011", name: "Books", items: [{ product: "Programming in JS", qty: 20, price: 850 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-27T11:00:00Z" },
  { _id: "o012", name: "Sports", items: [{ product: "Football", qty: 8, price: 1500 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-27T14:15:00Z" },
  { _id: "o013", name: "Cosmetics", items: [{ product: "Face Cream", qty: 30, price: 600 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-28T10:00:00Z" },
  { _id: "o014", name: "Perfume Order", items: [{ product: "Dior Sauvage", qty: 6, price: 5500 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-28T12:30:00Z" },
  { _id: "o015", name: "Car Parts", items: [{ product: "Brake Pads", qty: 10, price: 2100 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 },{ product: "Backpacks", qty: 15, price: 1200 }], date: "2025-08-29T09:45:00Z" }
];

export const notes = [
  { _id: "n001", title: "Meeting Supplier", note: "Discuss shipment delay.", tags: ["meeting","supplier"], date: "2025-08-20T09:00:00Z" },
  { _id: "n002", title: "Payment Reminder", note: "Abebe owes 5000 birr.", tags: ["payment","reminder"], date: "2025-08-21T10:15:00Z" },
  { _id: "n003", title: "New Order", note: "Check Samsung TV delivery.", tags: ["order","delivery"], date: "2025-08-21T11:30:00Z" },
  { _id: "n004", title: "Client Meeting", note: "Meet Sara in Bahir Dar.", tags: ["client","meeting"], date: "2025-08-22T09:00:00Z" },
  { _id: "n005", title: "Check Inventory", note: "Verify laptops stock.", tags: ["inventory"], date: "2025-08-22T15:00:00Z" },
  { _id: "n006", title: "Marketing Plan", note: "Launch FB ads campaign.", tags: ["marketing"], date: "2025-08-23T10:00:00Z" },
  { _id: "n007", title: "Maintenance", note: "Fix server downtime issue.", tags: ["IT","urgent"], date: "2025-08-23T12:00:00Z" },
  { _id: "n008", title: "Customer Feedback", note: "Positive review on service.", tags: ["feedback"], date: "2025-08-24T08:45:00Z" },
  { _id: "n009", title: "Schedule Training", note: "New staff orientation.", tags: ["HR","training"], date: "2025-08-24T14:20:00Z" },
  { _id: "n010", title: "Budget Planning", note: "Review Q3 expenses.", tags: ["finance"], date: "2025-08-25T09:00:00Z" },
  { _id: "n011", title: "Team Meeting", note: "Weekly sync on progress.", tags: ["meeting","team"], date: "2025-08-25T13:15:00Z" },
  { _id: "n012", title: "Call Supplier", note: "Follow up on furniture order.", tags: ["supplier"], date: "2025-08-26T10:30:00Z" },
  { _id: "n013", title: "Website Update", note: "Add products to catalog.", tags: ["website"], date: "2025-08-26T12:00:00Z" },
  { _id: "n014", title: "Logistics", note: "Arrange truck for delivery.", tags: ["logistics"], date: "2025-08-27T08:45:00Z" },
  { _id: "n015", title: "Annual Report", note: "Prepare docs for auditors.", tags: ["finance","report"], date: "2025-08-27T15:00:00Z" }
];


export const clients = [
  {
    _id: "cl1",
    name: "Ahmed Ali",
    city: "Addis Ababa",
    phone: "0911223344",
    type: "energy",
    balance: 4500,
    isOpen: true,
    transactions: [
      { reason: "Fuel Delivery", remark: "Diesel 500L", type: "debit", amount: 2500, date: new Date("2025-08-01") },
      { reason: "Payment", remark: "Bank Transfer", type: "credit", amount: 7000, date: new Date("2025-08-10") }
    ]
  },
  {
    _id: "cl2",
    name: "Mariam Bekele",
    city: "Dire Dawa",
    phone: "0922334455",
    type: "smarket",
    balance: 1250,
    isOpen: true,
    transactions: [
      { reason: "Groceries", remark: "Fruits & Vegetables", type: "debit", amount: 500, date: new Date("2025-07-28") },
      { reason: "Repayment", remark: "Cash", type: "credit", amount: 1000, date: new Date("2025-08-15") }
    ]
  },
  {
    _id: "cl3",
    name: "Yonas Kebede",
    city: "Bahir Dar",
    phone: "0933445566",
    type: "personall",
    balance: -1500,
    isOpen: false,
    transactions: [
      { reason: "Borrowed", remark: "Personal Loan", type: "debit", amount: 2000, date: new Date("2025-08-05") },
      { reason: "Partial Payment", remark: "Mobile Money", type: "credit", amount: 500, date: new Date("2025-08-12") }
    ]
  },
  {
    _id: "cl4",
    name: "Hassan Mohammed",
    city: "Mekelle",
    phone: "0944556677",
    type: "personalh",
    balance: 3200,
    isOpen: true,
    transactions: [
      { reason: "House Rent", remark: "Advance", type: "credit", amount: 4000, date: new Date("2025-08-01") },
      { reason: "Maintenance", remark: "Repairs", type: "debit", amount: 800, date: new Date("2025-08-08") }
    ]
  },
  {
    _id: "cl5",
    name: "Selam Fikre",
    city: "Gondar",
    phone: "0955667788",
    type: "smarket",
    balance: 900,
    isOpen: false,
    transactions: [
      { reason: "Shop Supplies", remark: "Cereals", type: "debit", amount: 1200, date: new Date("2025-07-25") },
      { reason: "Repayment", remark: "Cash", type: "credit", amount: 2100, date: new Date("2025-08-18") }
    ]
  },
  {
    _id: "cl6",
    name: "Rahel Tadesse",
    city: "Adama",
    phone: "0966778899",
    type: "energy",
    balance: 7800,
    isOpen: true,
    transactions: [
      { reason: "Fuel", remark: "Petrol 1000L", type: "debit", amount: 5000, date: new Date("2025-08-02") },
      { reason: "Payment", remark: "Cheque", type: "credit", amount: 12800, date: new Date("2025-08-11") }
    ]
  },
  {
    _id: "cl7",
    name: "Abel Girma",
    city: "Hawassa",
    phone: "0977889900",
    type: "personall",
    balance: 0,
    isOpen: true,
    transactions: [
      { reason: "Loan Taken", remark: "Personal", type: "debit", amount: 3000, date: new Date("2025-08-03") },
      { reason: "Full Repayment", remark: "Cash", type: "credit", amount: 3000, date: new Date("2025-08-20") }
    ]
  },
  {
    _id: "cl8",
    name: "Hanna Worku",
    city: "Jijiga",
    phone: "0988990011",
    type: "smarket",
    balance: 4200,
    isOpen: true,
    transactions: [
      { reason: "Goods Sold", remark: "Wholesale", type: "credit", amount: 5000, date: new Date("2025-08-07") },
      { reason: "Expense", remark: "Transport", type: "debit", amount: 800, date: new Date("2025-08-09") }
    ]
  },
  {
    _id: "cl9",
    name: "Samuel Desta",
    city: "Jimma",
    phone: "0999001122",
    type: "personalh",
    balance: -200,
    isOpen: true,
    transactions: [
      { reason: "House Repair", remark: "Plumbing", type: "debit", amount: 1200, date: new Date("2025-08-06") },
      { reason: "Payment", remark: "Bank Transfer", type: "credit", amount: 1000, date: new Date("2025-08-17") }
    ]
  },
  {
    _id: "cl10",
    name: "Lidya Yosef",
    city: "Harar",
    phone: "0900112233",
    type: "energy",
    balance: 6400,
    isOpen: true,
    transactions: [
      { reason: "Fuel", remark: "Kerosene", type: "debit", amount: 3600, date: new Date("2025-08-04") },
      { reason: "Payment", remark: "Cash", type: "credit", amount: 10000, date: new Date("2025-08-14") }
    ]
  },
  {
    _id: "cl11",
    name: "Meron Tesfaye",
    city: "Addis Ababa",
    phone: "0911334455",
    type: "smarket",
    balance: 2500,
    isOpen: false,
    transactions: [
      { reason: "Supplies", remark: "Rice & Flour", type: "debit", amount: 2000, date: new Date("2025-07-29") },
      { reason: "Payment", remark: "Cash", type: "credit", amount: 4500, date: new Date("2025-08-16") }
    ]
  },
  {
    _id: "cl12",
    name: "Dawit Mekonnen",
    city: "Bale",
    phone: "0922445566",
    type: "personall",
    balance: -500,
    isOpen: true,
    transactions: [
      { reason: "Loan Taken", remark: "Emergency", type: "debit", amount: 1500, date: new Date("2025-08-01") },
      { reason: "Repayment", remark: "Cash", type: "credit", amount: 1000, date: new Date("2025-08-13") }
    ]
  },
  {
    _id: "cl13",
    name: "Tigist Alemu",
    city: "Shashemene",
    phone: "0933556677",
    type: "personalh",
    balance: 6000,
    isOpen: true,
    transactions: [
      { reason: "House Rent", remark: "Tenant A", type: "credit", amount: 6000, date: new Date("2025-08-01") }
    ]
  },
  {
    _id: "cl14",
    name: "Kebede Nega",
    city: "Debre Markos",
    phone: "0944667788",
    type: "energy",
    balance: 9000,
    isOpen: true,
    transactions: [
      { reason: "Fuel Delivery", remark: "Petrol 1500L", type: "debit", amount: 7500, date: new Date("2025-08-03") },
      { reason: "Payment", remark: "Cheque", type: "credit", amount: 16500, date: new Date("2025-08-12") }
    ]
  },
  {
    _id: "cl15",
    name: "Sara Hailu",
    city: "Addis Ababa",
    phone: "0955778899",
    type: "smarket",
    balance: 3100,
    isOpen: true,
    transactions: [
      { reason: "Goods Sold", remark: "Local Store", type: "credit", amount: 4000, date: new Date("2025-08-10") },
      { reason: "Expense", remark: "Delivery", type: "debit", amount: 900, date: new Date("2025-08-18") }
    ]
  }
];
