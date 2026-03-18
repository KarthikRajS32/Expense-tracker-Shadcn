import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const ExpenseSummary = ({ expenses }) => {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const topCategory = Object.entries(categoryTotals)
    .sort(([,a], [,b]) => b - a)[0];

  const thisMonth = new Date().toISOString().slice(0, 7);
  const monthlyExpenses = expenses
    .filter(expense => expense.date.startsWith(thisMonth))
    .reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-4">
              <p className="text-sm text-blue-700 font-medium">Total Expenses</p>
              <p className="text-2xl font-bold text-blue-900">${totalExpenses.toFixed(2)}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-emerald-50 to-emerald-100 border-emerald-200">
            <CardContent className="p-4">
              <p className="text-sm text-emerald-700 font-medium">This Month</p>
              <p className="text-2xl font-bold text-emerald-900">${monthlyExpenses.toFixed(2)}</p>
            </CardContent>
          </Card>

          {topCategory && (
            <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
              <CardContent className="p-4">
                <p className="text-sm text-purple-700 font-medium">Top Category</p>
                <p className="text-lg font-bold text-purple-900 capitalize">
                  {topCategory[0]}
                </p>
                <p className="text-sm text-purple-700">${topCategory[1].toFixed(2)}</p>
              </CardContent>
            </Card>
          )}

          <Card className="bg-gradient-to-r from-slate-50 to-slate-100 border-slate-200">
            <CardContent className="p-4">
              <p className="text-sm text-slate-700 font-medium">Total Transactions</p>
              <p className="text-2xl font-bold text-slate-900">{expenses.length}</p>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExpenseSummary;