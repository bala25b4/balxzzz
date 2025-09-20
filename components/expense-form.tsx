"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Expense } from "@/app/page"

interface ExpenseFormProps {
  onSubmit: (expense: Omit<Expense, "id">) => void
  onCancel: () => void
}

const categorySubcategories = {
  Food: ["Groceries", "Dining Out", "Fast Food", "Coffee & Snacks", "Alcohol"],
  Transportation: ["Gas", "Public Transit", "Taxi/Uber", "Parking", "Car Maintenance"],
  Entertainment: ["Movies", "Concerts", "Games", "Books", "Streaming Services"],
  Utilities: ["Electricity", "Gas", "Water", "Internet", "Phone"],
  Healthcare: ["Doctor Visits", "Medications", "Dental", "Insurance", "Fitness"],
  Shopping: ["Clothing", "Electronics", "Home & Garden", "Personal Care", "Gifts"],
  Education: ["Tuition", "Books", "Courses", "Supplies", "Training"],
  Travel: ["Flights", "Hotels", "Car Rental", "Activities", "Food & Dining"],
  Other: ["Miscellaneous", "Fees", "Donations", "Subscriptions", "Emergency"],
}

const categories = Object.keys(categorySubcategories)

export function ExpenseForm({ onSubmit, onCancel }: ExpenseFormProps) {
  const [formData, setFormData] = useState({
    amount: "",
    description: "",
    category: "",
    subcategory: "",
    date: new Date().toISOString().split("T")[0],
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.amount || !formData.description || !formData.category || !formData.subcategory) {
      return
    }

    setIsSubmitting(true)

    // Simulate processing time for visual effect
    await new Promise((resolve) => setTimeout(resolve, 500))

    onSubmit({
      amount: Number.parseFloat(formData.amount),
      description: formData.description,
      category: formData.category,
      subcategory: formData.subcategory,
      date: formData.date,
    })

    setFormData({
      amount: "",
      description: "",
      category: "",
      subcategory: "",
      date: new Date().toISOString().split("T")[0],
    })

    setIsSubmitting(false)
  }

  const handleCategoryChange = (value: string) => {
    setFormData((prev) => ({ ...prev, category: value, subcategory: "" }))
  }

  return (
    <Card className="max-w-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/20">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-emerald-500/5">
        <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
          ✨ Add New Expense
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-sm font-medium text-foreground">
                Amount ($)
              </Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={formData.amount}
                onChange={(e) => setFormData((prev) => ({ ...prev, amount: e.target.value }))}
                className="bg-input border-border focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date" className="text-sm font-medium text-foreground">
                Date
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                className="bg-input border-border focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sm font-medium text-foreground">
                Category
              </Label>
              <Select value={formData.category} onValueChange={handleCategoryChange}>
                <SelectTrigger className="bg-input border-border focus:ring-2 focus:ring-primary/20 transition-all duration-200">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category} className="hover:bg-primary/10">
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subcategory" className="text-sm font-medium text-foreground">
                Subcategory
              </Label>
              <Select
                value={formData.subcategory}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, subcategory: value }))}
                disabled={!formData.category}
              >
                <SelectTrigger className="bg-input border-border focus:ring-2 focus:ring-primary/20 transition-all duration-200 disabled:opacity-50">
                  <SelectValue placeholder={formData.category ? "Select subcategory" : "Select category first"} />
                </SelectTrigger>
                <SelectContent>
                  {formData.category &&
                    categorySubcategories[formData.category as keyof typeof categorySubcategories]?.map(
                      (subcategory) => (
                        <SelectItem key={subcategory} value={subcategory} className="hover:bg-primary/10">
                          {subcategory}
                        </SelectItem>
                      ),
                    )}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium text-foreground">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Enter expense description..."
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              className="bg-input border-border min-h-[100px] focus:ring-2 focus:ring-primary/20 transition-all duration-200"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary/90 text-primary-foreground transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl disabled:transform-none"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                  Adding...
                </>
              ) : (
                "Add Expense"
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
              className="border-border hover:bg-accent hover:text-accent-foreground bg-transparent transform hover:scale-105 transition-all duration-200"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
