"use client";

import { useDashboard } from "../context/DashboardContext";

export default function SummaryCards() {
  const { balance, totalIncome, totalExpenses } = useDashboard();

  const cards = [
    {
      label: "Total Balance",
      value: balance,
      color: "bg-gradient-to-br from-blue-500 to-blue-700",
      icon: (
        <svg className="w-8 h-8 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
    },
    {
      label: "Income",
      value: totalIncome,
      color: "bg-gradient-to-br from-emerald-500 to-emerald-700",
      icon: (
        <svg className="w-8 h-8 text-emerald-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
        </svg>
      ),
    },
    {
      label: "Expenses",
      value: totalExpenses,
      color: "bg-gradient-to-br from-rose-500 to-rose-700",
      icon: (
        <svg className="w-8 h-8 text-rose-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`${card.color} rounded-xl p-5 text-white shadow-lg`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium opacity-90">{card.label}</span>
            {card.icon}
          </div>
          <p className="text-2xl font-bold">
            ${card.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
        </div>
      ))}
    </div>
  );
}
