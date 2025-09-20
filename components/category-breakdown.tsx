"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import type { Expense } from "@/app/page"

interface CategoryBreakdownProps {
  expenses: Expense[]
}

const COLORS = [
  "#ff6b9d", // Hot pink
  "#a855f7", // Purple
  "#3b82f6", // Blue
  "#10b981", // Emerald
  "#f59e0b", // Amber
  "#ef4444", // Red
  "#06b6d4", // Cyan
  "#8b5cf6", // Violet
  "#f97316", // Orange
]

export function CategoryBreakdown({ expenses }: CategoryBreakdownProps) {
  // Group expenses by category and sum amounts
  const categoryData = expenses.reduce(
    (acc, expense) => {
      const existingCategory = acc.find((item) => item.name === expense.category)
      if (existingCategory) {
        existingCategory.value += expense.amount
      } else {
        acc.push({ name: expense.category, value: expense.amount })
      }
      return acc
    },
    [] as { name: string; value: number }[],
  )

  // Sort by value descending
  categoryData.sort((a, b) => b.value - a.value)

  return (
    <Card className="shadow-2xl hover:shadow-rainbow transition-all duration-500 transform hover:scale-105 border-2 border-gradient-to-r from-blue-200 via-green-200 to-yellow-200 bg-gradient-to-br from-white via-blue-50 to-green-50">
      <CardHeader className="bg-gradient-to-r from-blue-100 via-green-100 to-yellow-100">
        <CardTitle className="text-xl font-bold bg-gradient-to-r from-blue-600 via-green-600 to-yellow-600 bg-clip-text text-transparent">
          🎨 Colorful Category Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
                animationBegin={0}
                animationDuration={1000}
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                    className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => [`$${value.toFixed(2)}`, "Amount"]}
                contentStyle={{
                  background: "linear-gradient(135deg, #fef3c7 0%, #ddd6fe 50%, #fce7f3 100%)",
                  border: "2px solid #a855f7",
                  borderRadius: "12px",
                  boxShadow: "0 10px 25px rgba(168, 85, 247, 0.3)",
                  color: "#7c3aed",
                  fontWeight: "bold",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
