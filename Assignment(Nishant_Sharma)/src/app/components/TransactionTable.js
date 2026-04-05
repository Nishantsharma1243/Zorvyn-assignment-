"use client";

import { useState } from "react";
import { useDashboard } from "../context/DashboardContext";

export default function TransactionTable() {
  const {
    filteredTransactions,
    role,
    filterCategory,
    setFilterCategory,
    filterType,
    setFilterType,
    searchQuery,
    setSearchQuery,
    sortField,
    setSortField,
    sortOrder,
    setSortOrder,
    categories,
    deleteTransaction,
    editTransaction,
  } = useDashboard();

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  function startEdit(t) {
    setEditingId(t.id);
    setEditForm({ description: t.description, amount: t.amount, category: t.category, type: t.type, date: t.date });
  }

  function saveEdit() {
    editTransaction(editingId, { ...editForm, amount: parseFloat(editForm.amount) });
    setEditingId(null);
  }

  function handleSort(field) {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  }

  function sortIcon(field) {
    if (sortField !== field) return "  ";
    return sortOrder === "asc" ? " ↑" : " ↓";
  }

  return (
    <div className="bg-white rounded-xl shadow p-5 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Transactions</h3>

      {/* filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Search transactions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm flex-1 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {filteredTransactions.length === 0 ? (
        <p className="text-gray-400 text-center py-10">No transactions found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-2 cursor-pointer select-none" onClick={() => handleSort("date")}>
                  Date{sortIcon("date")}
                </th>
                <th className="pb-2">Description</th>
                <th className="pb-2 cursor-pointer select-none" onClick={() => handleSort("category")}>
                  Category{sortIcon("category")}
                </th>
                <th className="pb-2">Type</th>
                <th className="pb-2 cursor-pointer select-none text-right" onClick={() => handleSort("amount")}>
                  Amount{sortIcon("amount")}
                </th>
                {role === "admin" && <th className="pb-2 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((t) => (
                <tr key={t.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  {editingId === t.id ? (
                    <>
                      <td className="py-3">
                        <input type="date" value={editForm.date} onChange={(e) => setEditForm({ ...editForm, date: e.target.value })} className="border rounded px-2 py-1 text-sm w-full" />
                      </td>
                      <td className="py-3">
                        <input value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className="border rounded px-2 py-1 text-sm w-full" />
                      </td>
                      <td className="py-3">
                        <input value={editForm.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })} className="border rounded px-2 py-1 text-sm w-full" />
                      </td>
                      <td className="py-3">
                        <select value={editForm.type} onChange={(e) => setEditForm({ ...editForm, type: e.target.value })} className="border rounded px-2 py-1 text-sm">
                          <option value="income">Income</option>
                          <option value="expense">Expense</option>
                        </select>
                      </td>
                      <td className="py-3 text-right">
                        <input type="number" step="0.01" value={editForm.amount} onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })} className="border rounded px-2 py-1 text-sm w-24 text-right" />
                      </td>
                      <td className="py-3 text-right space-x-2">
                        <button onClick={saveEdit} className="text-emerald-600 hover:underline text-xs font-medium">Save</button>
                        <button onClick={() => setEditingId(null)} className="text-gray-400 hover:underline text-xs">Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-3 text-gray-600">{t.date}</td>
                      <td className="py-3 font-medium text-gray-800">{t.description}</td>
                      <td className="py-3">
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">{t.category}</span>
                      </td>
                      <td className="py-3">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${t.type === "income" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
                          {t.type}
                        </span>
                      </td>
                      <td className={`py-3 text-right font-medium ${t.type === "income" ? "text-emerald-600" : "text-rose-600"}`}>
                        {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
                      </td>
                      {role === "admin" && (
                        <td className="py-3 text-right space-x-2">
                          <button onClick={() => startEdit(t)} className="text-blue-500 hover:underline text-xs">Edit</button>
                          <button onClick={() => deleteTransaction(t.id)} className="text-rose-500 hover:underline text-xs">Delete</button>
                        </td>
                      )}
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
