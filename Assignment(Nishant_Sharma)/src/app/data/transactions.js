const transactions = [
  { id: 1, date: "2025-03-01", description: "Salary", amount: 5200, category: "Salary", type: "income" },
  { id: 2, date: "2025-03-02", description: "Grocery Store", amount: 87.50, category: "Food", type: "expense" },
  { id: 3, date: "2025-03-03", description: "Netflix Subscription", amount: 15.99, category: "Entertainment", type: "expense" },
  { id: 4, date: "2025-03-04", description: "Electric Bill", amount: 120.00, category: "Utilities", type: "expense" },
  { id: 5, date: "2025-03-05", description: "Freelance Payment", amount: 800, category: "Freelance", type: "income" },
  { id: 6, date: "2025-03-06", description: "Gas Station", amount: 45.00, category: "Transport", type: "expense" },
  { id: 7, date: "2025-03-07", description: "Restaurant Dinner", amount: 62.30, category: "Food", type: "expense" },
  { id: 8, date: "2025-03-08", description: "Gym Membership", amount: 40.00, category: "Health", type: "expense" },
  { id: 9, date: "2025-03-10", description: "Online Course", amount: 29.99, category: "Education", type: "expense" },
  { id: 10, date: "2025-03-12", description: "Side Project Income", amount: 350, category: "Freelance", type: "income" },
  { id: 11, date: "2025-03-14", description: "Water Bill", amount: 35.00, category: "Utilities", type: "expense" },
  { id: 12, date: "2025-03-15", description: "Coffee Shop", amount: 12.50, category: "Food", type: "expense" },
  { id: 13, date: "2025-03-16", description: "Spotify", amount: 9.99, category: "Entertainment", type: "expense" },
  { id: 14, date: "2025-03-18", description: "Uber Ride", amount: 22.00, category: "Transport", type: "expense" },
  { id: 15, date: "2025-03-20", description: "Clothing Store", amount: 95.00, category: "Shopping", type: "expense" },
  { id: 16, date: "2025-03-22", description: "Pharmacy", amount: 18.75, category: "Health", type: "expense" },
  { id: 17, date: "2025-03-24", description: "Internet Bill", amount: 60.00, category: "Utilities", type: "expense" },
  { id: 18, date: "2025-03-25", description: "Dividend Income", amount: 125, category: "Investment", type: "income" },
  { id: 19, date: "2025-03-27", description: "Supermarket", amount: 110.40, category: "Food", type: "expense" },
  { id: 20, date: "2025-03-29", description: "Movie Tickets", amount: 28.00, category: "Entertainment", type: "expense" },
];

export const monthlyTrend = [
  { month: "Oct", income: 5800, expenses: 3200, balance: 2600 },
  { month: "Nov", income: 6100, expenses: 3500, balance: 2600 },
  { month: "Dec", income: 5500, expenses: 4100, balance: 1400 },
  { month: "Jan", income: 6350, expenses: 3400, balance: 2950 },
  { month: "Feb", income: 5900, expenses: 3700, balance: 2200 },
  { month: "Mar", income: 6475, expenses: 3850, balance: 2625 },
];

export default transactions;
