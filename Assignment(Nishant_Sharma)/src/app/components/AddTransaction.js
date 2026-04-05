"use client";

import { useState } from "react";
import { useDashboard } from "../context/DashboardContext";

export default function AddTransaction() {
  const { role, addTransaction } = useDashboard();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    description: "",
    amount: "",
    category: "",
    type: "expense",
  });

  if (role !== "admin") return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description || !form.amount || !form.category) return;
    addTransaction({ ...form, amount: parseFloat(form.amount) });
    setForm({ date: new Date().toISOString().slice(0, 10), description: "", amount: "", category: "", type: "expense" });
    setOpen(false);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="mb-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
      >
        + Add Transaction
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-5 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">New Transaction</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" required />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" required />
        <input type="number" step="0.01" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" required />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm" required />
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <div className="flex gap-2">
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex-1 transition-colors">
            Save
          </button>
          <button type="button" onClick={() => setOpen(false)} className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm flex-1 transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
