"use client";

import { createContext, useContext, useState, useMemo } from "react";
import initialTransactions from "../data/transactions";

const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [role, setRole] = useState("admin");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    if (filterCategory !== "All") {
      result = result.filter((t) => t.category === filterCategory);
    }
    if (filterType !== "All") {
      result = result.filter((t) => t.type === filterType);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (sortField === "date") {
        valA = new Date(valA);
        valB = new Date(valB);
      }
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [transactions, filterCategory, filterType, searchQuery, sortField, sortOrder]);

  const categories = useMemo(() => {
    const cats = new Set(transactions.map((t) => t.category));
    return ["All", ...Array.from(cats).sort()];
  }, [transactions]);

  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const totalExpenses = useMemo(
    () => transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0),
    [transactions]
  );
  const balance = totalIncome - totalExpenses;

  function addTransaction(t) {
    const newId = Math.max(...transactions.map((x) => x.id)) + 1;
    setTransactions((prev) => [{ ...t, id: newId }, ...prev]);
  }

  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  function editTransaction(id, updated) {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  }

  return (
    <DashboardContext.Provider
      value={{
        transactions,
        filteredTransactions,
        role,
        setRole,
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
        totalIncome,
        totalExpenses,
        balance,
        addTransaction,
        deleteTransaction,
        editTransaction,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  return useContext(DashboardContext);
}
