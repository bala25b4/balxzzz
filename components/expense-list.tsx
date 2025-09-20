"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Calendar, Tag, Wallet } from "lucide-react"
import type { Expense } from "@/app/page"
import { useState } from "react"

interface ExpenseListProps {
  expenses: Expense[]
  onDelete: (id: string) => void
}

const categoryColors: Record<string, string> = {
  Food: "bg-emerald-100 text-emerald-800 hover:bg-emerald-200",
  Transportation: "bg-blue-100 text-blue-800 hover:bg-blue-200",
  Entertainment: "bg-purple-100 text-purple-800 hover:bg-purple-200",
  Utilities: "bg-orange-100 text-orange-800 hover:bg-orange-200",
  Healthcare: "bg-red-100 text-red-800 hover:bg-red-200",
  Shopping: "bg-pink-100 text-pink-800 hover:bg-pink-200",
  Education: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200",
  Travel: "bg-teal-100 text-teal-800 hover:bg-teal-200",
  Other: "bg-gray-100 text-gray-800 hover:bg-gray-200",
}

export function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    await new Promise((resolve) => setTimeout(resolve, 300))
    onDelete(id)
    setDeletingId(null)
  }

  return (
    <Card className="shadow-xl border-2 hover:border-primary/20 transition-all duration-300">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-emerald-500/5">
        <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">📋 All Expenses</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {sortedExpenses.length === 0 ? (
            <div className="text-center py-12 animate-in fade-in duration-500">
              <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                <Wallet className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-lg">No expenses recorded yet.</p>
              <p className="text-sm text-muted-foreground mt-2">
                Start tracking your spending by adding your first expense!
              </p>
            </div>
          ) : (
            sortedExpenses.map((expense, index) => (
              <div
                key={expense.id}
                className={`flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/50 hover:shadow-md transition-all duration-300 transform hover:scale-[1.02] animate-in slide-in-from-left ${
                  deletingId === expense.id ? "animate-out slide-out-to-right opacity-0" : ""
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium text-foreground">{expense.description}</h3>
                    <Badge
                      variant="secondary"
                      className={`${categoryColors[expense.category] || categoryColors.Other} transition-all duration-200 hover:scale-105`}
                    >
                      {expense.category}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-xs border-primary/30 text-primary hover:bg-primary/10 transition-all duration-200"
                    >
                      <Tag className="w-3 h-3 mr-1" />
                      {expense.subcategory}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {new Date(expense.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-lg font-semibold bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">
                    ${expense.amount.toFixed(2)}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(expense.id)}
                    disabled={deletingId === expense.id}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10 transform hover:scale-110 transition-all duration-200"
                  >
                    {deletingId === expense.id ? (
                      <div className="w-4 h-4 border-2 border-destructive/30 border-t-destructive rounded-full animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
