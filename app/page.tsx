"use client"

import { useState } from "react"
import { ExpenseDashboard } from "@/components/expense-dashboard"
import { ExpenseForm } from "@/components/expense-form"
import { ExpenseList } from "@/components/expense-list"
import { Sidebar } from "@/components/sidebar"
import { PWAInstallPrompt } from "@/components/pwa-install-prompt"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export interface Expense {
  id: string
  amount: number
  description: string
  category: string
  subcategory: string
  date: string
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: "1",
      amount: 45.99,
      description: "Grocery shopping",
      category: "Food",
      subcategory: "Groceries",
      date: "2024-01-15",
    },
    {
      id: "2",
      amount: 12.5,
      description: "Coffee",
      category: "Food",
      subcategory: "Dining Out",
      date: "2024-01-14",
    },
    {
      id: "3",
      amount: 89.0,
      description: "Gas bill",
      category: "Utilities",
      subcategory: "Gas",
      date: "2024-01-13",
    },
    {
      id: "4",
      amount: 25.0,
      description: "Movie tickets",
      category: "Entertainment",
      subcategory: "Movies",
      date: "2024-01-12",
    },
  ])

  const [activeView, setActiveView] = useState<"dashboard" | "expenses" | "add">("dashboard")
  const [showAddForm, setShowAddForm] = useState(false)

  const addExpense = (expense: Omit<Expense, "id">) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
    }
    setExpenses((prev) => [newExpense, ...prev])
    setShowAddForm(false)
    setActiveView("dashboard")
  }

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 via-blue-50 via-green-50 to-yellow-100 animate-gradient-x transition-all duration-500">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 via-blue-500 via-green-500 to-yellow-500 bg-clip-text text-transparent animate-pulse">
                {activeView === "dashboard" && "✨ Dashboard"}
                {activeView === "expenses" && "💰 All Expenses"}
                {activeView === "add" && "➕ Add Expense"}
              </h1>
              <p className="text-slate-700 mt-1 font-medium">
                {activeView === "dashboard" && "Track your spending with style and manage your colorful budget"}
                {activeView === "expenses" && "View and manage all your vibrant expenses"}
                {activeView === "add" && "Add a new colorful expense to your tracker"}
              </p>
            </div>

            {activeView !== "add" && (
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-purple-500 hover:via-blue-500 hover:to-green-500 text-white transform hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 animate-bounce-subtle border-2 border-white/20"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Expense
              </Button>
            )}
          </div>

          {showAddForm && (
            <div className="mb-8 animate-slide-in-top">
              <ExpenseForm onSubmit={addExpense} onCancel={() => setShowAddForm(false)} />
            </div>
          )}

          {activeView === "dashboard" && !showAddForm && (
            <div className="animate-fade-in">
              <ExpenseDashboard expenses={expenses} />
            </div>
          )}

          {activeView === "expenses" && !showAddForm && (
            <div className="animate-fade-in">
              <ExpenseList expenses={expenses} onDelete={deleteExpense} />
            </div>
          )}

          {activeView === "add" && (
            <div className="animate-slide-in-bottom">
              <ExpenseForm onSubmit={addExpense} onCancel={() => setActiveView("dashboard")} />
            </div>
          )}
        </div>
      </main>

      <PWAInstallPrompt />
    </div>
  )
}
