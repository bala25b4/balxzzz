import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ExpenseChart } from "@/components/expense-chart"
import { CategoryBreakdown } from "@/components/category-breakdown"
import { RecentExpenses } from "@/components/recent-expenses"
import { DollarSign, TrendingDown, TrendingUp, Wallet } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseDashboardProps {
  expenses: Expense[]
}

export function ExpenseDashboard({ expenses }: ExpenseDashboardProps) {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const thisMonthExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date)
    const now = new Date()
    return expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear()
  })
  const thisMonthTotal = thisMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const avgExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-2xl hover:shadow-pink-500/50 transition-all duration-500 transform hover:scale-110 animate-in fade-in duration-500 border-2 border-pink-200 hover:border-pink-400 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 hover:from-pink-100 hover:to-purple-100">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gradient-to-br from-pink-100 to-purple-100">
            <CardTitle className="text-sm font-medium text-purple-700">Total Expenses</CardTitle>
            <div className="p-3 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full shadow-lg">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-pink-700 bg-clip-text text-transparent animate-pulse">
              ${totalExpenses.toFixed(2)}
            </div>
            <p className="text-xs text-purple-600 font-medium">All time spending ✨</p>
          </CardContent>
        </Card>

        <Card
          className="shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 transform hover:scale-110 animate-in fade-in duration-500 border-2 border-blue-200 hover:border-cyan-400 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 hover:from-blue-100 hover:to-cyan-100"
          style={{ animationDelay: "100ms" }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gradient-to-br from-blue-100 to-cyan-100">
            <CardTitle className="text-sm font-medium text-blue-700">This Month</CardTitle>
            <div className="p-3 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full shadow-lg">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent animate-pulse">
              ${thisMonthTotal.toFixed(2)}
            </div>
            <p className="text-xs text-blue-600 font-medium">Current month spending 📈</p>
          </CardContent>
        </Card>

        <Card
          className="shadow-2xl hover:shadow-orange-500/50 transition-all duration-500 transform hover:scale-110 animate-in fade-in duration-500 border-2 border-orange-200 hover:border-red-400 bg-gradient-to-br from-orange-50 via-red-50 to-orange-100 hover:from-orange-100 hover:to-red-100"
          style={{ animationDelay: "200ms" }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gradient-to-br from-orange-100 to-red-100">
            <CardTitle className="text-sm font-medium text-orange-700">Average Expense</CardTitle>
            <div className="p-3 bg-gradient-to-r from-orange-400 to-red-500 rounded-full shadow-lg">
              <TrendingDown className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent animate-pulse">
              ${avgExpense.toFixed(2)}
            </div>
            <p className="text-xs text-orange-600 font-medium">Per transaction 💸</p>
          </CardContent>
        </Card>

        <Card
          className="shadow-2xl hover:shadow-green-500/50 transition-all duration-500 transform hover:scale-110 animate-in fade-in duration-500 border-2 border-green-200 hover:border-emerald-400 bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 hover:from-green-100 hover:to-emerald-100"
          style={{ animationDelay: "300ms" }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gradient-to-br from-green-100 to-emerald-100">
            <CardTitle className="text-sm font-medium text-green-700">Transactions</CardTitle>
            <div className="p-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-lg">
              <Wallet className="h-5 w-5 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent animate-pulse">
              {expenses.length}
            </div>
            <p className="text-xs text-green-600 font-medium">Total recorded 💳</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="animate-in slide-in-from-left duration-700" style={{ animationDelay: "400ms" }}>
          <ExpenseChart expenses={expenses} />
        </div>
        <div className="animate-in slide-in-from-right duration-700" style={{ animationDelay: "500ms" }}>
          <CategoryBreakdown expenses={expenses} />
        </div>
      </div>

      <div className="animate-in slide-in-from-bottom duration-700" style={{ animationDelay: "600ms" }}>
        <RecentExpenses expenses={expenses.slice(0, 5)} />
      </div>
    </div>
  )
}
