export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  date: string; // ISO YYYY-MM-DD format for easy sorting
  description: string;
  amount: number; // Integer in paise (1 INR = 100 paise); use `type` for sign
  category: string;
  type: TransactionType;
}


export const mockTransactions: Transaction[] = [
  {
    id: "txn-001",
    date: "2026-12-01",
    description: "Monthly software salary",
    amount: 8500000,
    category: "Salary",
    type: "income",
  },
  {
    id: "txn-002",
    date: "2026-12-02",
    description: "Apartment rent payment",
    amount: 1650000,
    category: "Housing",
    type: "expense",
  },
  {
    id: "txn-003",
    date: "2026-12-03",
    description: "Fresh vegetables and groceries",
    amount: 184000,
    category: "Groceries",
    type: "expense",
  },
  {
    id: "txn-004",
    date: "2026-12-04",
    description: "Fiber broadband monthly bill",
    amount: 99900,
    category: "Utilities",
    type: "expense",
  },
  {
    id: "txn-005",
    date: "2026-12-05",
    description: "BESCOM electricity bill",
    amount: 142000,
    category: "Utilities",
    type: "expense",
  },
  {
    id: "txn-006",
    date: "2026-12-06",
    description: "Filter coffee and masala dosa",
    amount: 26000,
    category: "Dining",
    type: "expense",
  },
  {
    id: "txn-007",
    date: "2026-12-08",
    description: "Freelance UI landing page",
    amount: 1400000,
    category: "Freelance",
    type: "income",
  },
  {
    id: "txn-008",
    date: "2026-12-09",
    description: "Petrol refill",
    amount: 120000,
    category: "Transport",
    type: "expense",
  },
  {
    id: "txn-009",
    date: "2026-12-10",
    description: "Pharmacy medicines",
    amount: 61500,
    category: "Health",
    type: "expense",
  },
  {
    id: "txn-010",
    date: "2026-12-12",
    description: "Quarterly index fund dividend",
    amount: 245000,
    category: "Investments",
    type: "income",
  },
  {
    id: "txn-011",
    date: "2026-12-13",
    description: "Weekend dinner with friends",
    amount: 215000,
    category: "Dining",
    type: "expense",
  },
  {
    id: "txn-012",
    date: "2026-12-15",
    description: "Mobile prepaid recharge",
    amount: 34900,
    category: "Utilities",
    type: "expense",
  },
  {
    id: "txn-013",
    date: "2026-12-16",
    description: "Supermarket pantry restock",
    amount: 238000,
    category: "Groceries",
    type: "expense",
  },
  {
    id: "txn-014",
    date: "2026-12-18",
    description: "Sold old mechanical keyboard",
    amount: 320000,
    category: "Resale",
    type: "income",
  },
  {
    id: "txn-015",
    date: "2026-12-19",
    description: "Gym monthly membership",
    amount: 150000,
    category: "Health",
    type: "expense",
  },
  {
    id: "txn-016",
    date: "2026-12-21",
    description: "Auto and cab rides",
    amount: 54000,
    category: "Transport",
    type: "expense",
  },
  {
    id: "txn-017",
    date: "2026-12-22",
    description: "Online TypeScript course",
    amount: 129900,
    category: "Education",
    type: "expense",
  },
  {
    id: "txn-018",
    date: "2026-12-24",
    description: "Year-end performance bonus",
    amount: 1500000,
    category: "Salary",
    type: "income",
  },
  {
    id: "txn-019",
    date: "2026-12-26",
    description: "Holiday gifts for family",
    amount: 380000,
    category: "Shopping",
    type: "expense",
  },
  {
    id: "txn-020",
    date: "2026-12-28",
    description: "Music and video streaming",
    amount: 49900,
    category: "Entertainment",
    type: "expense",
  },
];
