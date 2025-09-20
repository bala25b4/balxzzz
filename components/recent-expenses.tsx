import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Expense } from "@/app/page"

interface RecentExpensesProps {
  expenses: Expense[]
}

const categoryColors: Record<string, string> = {
  Food: "bg-gradient-to-r from-green-200 to-emerald-300 text-green-800 border border-green-300",
  Transportation: "bg-gradient-to-r from-blue-200 to-cyan-300 text-blue-800 border border-blue-300",
  Entertainment: "bg-gradient-to-r from-purple-200 to-pink-300 text-purple-800 border border-purple-300",
  Utilities: "bg-gradient-to-r from-orange-200 to-yellow-300 text-orange-800 border border-orange-300",
  Healthcare: "bg-gradient-to-r from-red-200 to-pink-300 text-red-800 border border-red-300",
  Shopping: "bg-gradient-to-r from-pink-200 to-rose-300 text-pink-800 border border-pink-300",
  Education: "bg-gradient-to-r from-indigo-200 to-purple-300 text-indigo-800 border border-indigo-300",
  Travel: "bg-gradient-to-r from-teal-200 to-cyan-300 text-teal-800 border border-teal-300",
  Other: "bg-gradient-to-r from-gray-200 to-slate-300 text-gray-800 border border-gray-300",
}

const categoryEmojis: Record<string, string> = {
  Food: "🍕",
  Transportation: "🚗",
  Entertainment: "🎬",
  Utilities: "⚡",
  Healthcare: "🏥",
  Shopping: "🛍️",
  Education: "📚",
  Travel: "✈️",
  Other: "📦",
}

export function RecentExpenses({ expenses }: RecentExpensesProps) {
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Card className="shadow-2xl hover:shadow-rainbow transition-all duration-500 transform hover:scale-105 border-2 border-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-gradient-to-br from-white via-yellow-50 to-pink-50">
      <CardHeader className="bg-gradient-to-r from-yellow-100 via-pink-100 to-purple-100">
        <CardTitle className="text-xl font-bold bg-gradient-to-r from-yellow-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
          ⭐ Recent Colorful Expenses
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedExpenses.length === 0 ? (
            <p className="text-purple-600 text-center py-4 font-medium">No recent expenses 🌈</p>
          ) : (
            sortedExpenses.map((expense, index) => (
              <div
                key={expense.id}
                className="flex items-center justify-between p-4 border-2 border-gradient-to-r from-pink-200 to-purple-200 rounded-xl bg-gradient-to-r from-white via-pink-50 to-purple-50 hover:from-pink-100 hover:to-purple-100 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{categoryEmojis[expense.category] || categoryEmojis.Other}</span>
                    <h4 className="font-bold text-purple-800">{expense.description}</h4>
                    <Badge
                      variant="secondary"
                      className={`${categoryColors[expense.category] || categoryColors.Other} font-medium px-3 py-1 shadow-md`}
                    >
                      {expense.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-purple-600 font-medium ml-11">
                    📅 {new Date(expense.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-purple-600 font-medium ml-11">🏷️ {expense.subcategory}</p>
                </div>
                <span className="font-bold text-2xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  ${expense.amount.toFixed(2)}
                </span>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
