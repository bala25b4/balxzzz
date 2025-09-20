"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { Expense } from "@/app/page"

interface ExpenseChartProps {
  expenses: Expense[]
}

export function ExpenseChart({ expenses }: ExpenseChartProps) {
  // Group expenses by date and sum amounts
  const chartData = expenses.reduce(
    (acc, expense) => {
      const date = new Date(expense.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })

      const existingEntry = acc.find((entry) => entry.date === date)
      if (existingEntry) {
        existingEntry.amount += expense.amount
      } else {
        acc.push({ date, amount: expense.amount })
      }

      return acc
    },
    [] as { date: string; amount: number }[],
  )

  // Sort by date
  chartData.sort((a, b) => new Date(a.date + ", 2024").getTime() - new Date(b.date + ", 2024").getTime())

  return (
    <Card className="shadow-2xl hover:shadow-rainbow transition-all duration-500 transform hover:scale-105 border-2 border-gradient-to-r from-pink-200 via-purple-200 to-blue-200 bg-gradient-to-br from-white via-pink-50 to-purple-50">
      <CardHeader className="bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100">
        <CardTitle className="text-xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
          📊 Daily Spending Rainbow
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
              <XAxis dataKey="date" className="text-purple-600 font-medium" fontSize={12} tick={{ fill: "#7c3aed" }} />
              <YAxis
                className="text-purple-600 font-medium"
                fontSize={12}
                tickFormatter={(value) => `$${value}`}
                tick={{ fill: "#7c3aed" }}
              />
              <Tooltip
                formatter={(value: number) => [`$${value.toFixed(2)}`, "Amount"]}
                labelStyle={{ color: "#7c3aed", fontWeight: "bold" }}
                contentStyle={{
                  background: "linear-gradient(135deg, #fdf2f8 0%, #f3e8ff 50%, #dbeafe 100%)",
                  border: "2px solid #c084fc",
                  borderRadius: "12px",
                  boxShadow: "0 10px 25px rgba(192, 132, 252, 0.3)",
                }}
              />
              <Bar
                dataKey="amount"
                fill="url(#rainbowGradient)"
                radius={[8, 8, 0, 0]}
                className="hover:opacity-80 transition-opacity duration-300"
              />
              <defs>
                <linearGradient id="rainbowGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="25%" stopColor="#a855f7" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="75%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
