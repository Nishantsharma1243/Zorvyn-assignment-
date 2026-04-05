"use client";

import { DashboardProvider } from "./context/DashboardContext";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import AddTransaction from "./components/AddTransaction";
import TransactionTable from "./components/TransactionTable";
import Insights from "./components/Insights";

export default function Home() {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <SummaryCards />
          <Charts />
          <Insights />
          <AddTransaction />
          <TransactionTable />
        </main>
      </div>
    </DashboardProvider>
  );
}
