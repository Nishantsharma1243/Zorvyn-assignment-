"use client";

import { useDashboard } from "../context/DashboardContext";

export default function Header() {
  const { role, setRole } = useDashboard();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">FinTrack</h1>
          <p className="text-xs text-gray-500">Personal Finance Dashboard</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">Role:</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${role === "admin" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>
            {role === "admin" ? "Full Access" : "Read Only"}
          </span>
        </div>
      </div>
    </header>
  );
}
