"use client";

import { useMemo } from "react";
import { useDashboard } from "../context/DashboardContext";

export default function Insights() {
  const { transactions, totalIncome, totalExpenses } = useDashboard();

  const insights = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    if (expenses.length === 0) return [];

    const byCategory = {};
    expenses.forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });

    const sorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
    const topCategory = sorted[0];
    const savingsRate = totalIncome > 0 ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1) : 0;
    const avgDaily = (totalExpenses / 30).toFixed(2);

    const result = [];

    if (topCategory) {
      result.push({
        title: "Top Spending",
        text: `${topCategory[0]} at $${topCategory[1].toFixed(2)}`,
        color: "text-rose-600",
        bg: "bg-rose-50",
      });
    }

    result.push({
      title: "Savings Rate",
      text: `${savingsRate}% of income saved`,
      color: "text-blue-600",
      bg: "bg-blue-50",
    });

    result.push({
      title: "Daily Average",
      text: `$${avgDaily} spent per day`,
      color: "text-amber-600",
      bg: "bg-amber-50",
    });

    if (sorted.length >= 2) {
      result.push({
        title: "Least Spending",
        text: `${sorted[sorted.length - 1][0]} at $${sorted[sorted.length - 1][1].toFixed(2)}`,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
      });
    }

    return result;
  }, [transactions, totalIncome, totalExpenses]);

  if (insights.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow p-5 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Insights</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {insights.map((item) => (
          <div key={item.title} className={`${item.bg} rounded-lg p-4`}>
            <p className={`text-xs font-medium ${item.color} mb-1`}>{item.title}</p>
            <p className="text-sm font-semibold text-gray-800">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
