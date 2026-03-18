import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { X, Target, DollarSign, TrendingUp, AlertTriangle, Save, Plus, Trash2 } from 'lucide-react';

const BudgetModal = ({ isOpen, onClose, monthlyBudget, setMonthlyBudget, expenses }) => {
  const [budgetData, setBudgetData] = useState({
    monthly: monthlyBudget,
    categories: {
      food: 600,
      transportation: 300,
      entertainment: 200,
      utilities: 400,
      healthcare: 300,
      shopping: 400,
      education: 200,
      other: 100
    }
  });
  const [isSaving, setIsSaving] = useState(false);

  const categorySpending = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const totalCategoryBudgets = Object.values(budgetData.categories).reduce((sum, budget) => sum + budget, 0);
  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setMonthlyBudget(budgetData.monthly);
    setIsSaving(false);
    onClose();
  };

  const handleCategoryBudgetChange = (category, value) => {
    setBudgetData({
      ...budgetData,
      categories: {
        ...budgetData.categories,
        [category]: parseFloat(value) || 0
      }
    });
  };

  const getCategoryProgress = (category) => {
    const spent = categorySpending[category] || 0;
    const budget = budgetData.categories[category] || 0;
    return budget > 0 ? (spent / budget) * 100 : 0;
  };

  const getCategoryStatus = (category) => {
    const progress = getCategoryProgress(category);
    if (progress >= 100) return 'over';
    if (progress >= 80) return 'warning';
    return 'good';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-600" />
            Budget Management
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </CardHeader>
        
        <CardContent className="space-y-8">
          {/* Overall Budget */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              Monthly Budget Overview
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="p-6">
                  <div className="space-y-2">
                    <Label>Monthly Budget Limit</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <Input
                        type="number"
                        value={budgetData.monthly}
                        onChange={(e) => setBudgetData({ ...budgetData, monthly: parseFloat(e.target.value) || 0 })}
                        className="pl-10 text-lg font-semibold"
                        min="0"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-green-700 font-medium">Total Spent</p>
                  <p className="text-2xl font-bold text-green-900">${totalSpent.toFixed(2)}</p>
                  <p className="text-xs text-green-600 mt-1">
                    {((totalSpent / budgetData.monthly) * 100).toFixed(1)}% of budget
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-purple-700 font-medium">Remaining</p>
                  <p className="text-2xl font-bold text-purple-900">
                    ${Math.max(0, budgetData.monthly - totalSpent).toFixed(2)}
                  </p>
                  <p className="text-xs text-purple-600 mt-1">
                    {Math.max(0, ((budgetData.monthly - totalSpent) / budgetData.monthly) * 100).toFixed(1)}% left
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Budget Progress</span>
                <span className={`font-medium ${totalSpent > budgetData.monthly ? 'text-red-600' : 'text-slate-600'}`}>
                  ${totalSpent.toFixed(2)} / ${budgetData.monthly.toFixed(2)}
                </span>
              </div>
              <Progress 
                value={Math.min(100, (totalSpent / budgetData.monthly) * 100)} 
                className="h-3"
              />
            </div>
          </div>

          {/* Category Budgets */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                Category Budgets
              </h3>
              <div className="text-sm text-slate-600">
                Total: ${totalCategoryBudgets.toFixed(2)}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(budgetData.categories).map(([category, budget]) => {
                const spent = categorySpending[category] || 0;
                const progress = getCategoryProgress(category);
                const status = getCategoryStatus(category);
                
                return (
                  <Card key={category} className={`border-l-4 ${
                    status === 'over' ? 'border-l-red-500 bg-red-50' :
                    status === 'warning' ? 'border-l-orange-500 bg-orange-50' :
                    'border-l-green-500 bg-green-50'
                  }`}>
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium capitalize flex items-center gap-2">
                            {category === 'food' && '🍕'}
                            {category === 'transportation' && '🚗'}
                            {category === 'entertainment' && '🎬'}
                            {category === 'utilities' && '⚡'}
                            {category === 'healthcare' && '🏥'}
                            {category === 'shopping' && '🛍️'}
                            {category === 'education' && '📚'}
                            {category === 'other' && '📦'}
                            {category}
                          </h4>
                          {status === 'over' && <AlertTriangle className="w-4 h-4 text-red-500" />}
                        </div>
                        
                        <div className="space-y-2">
                          <Label className="text-xs">Budget Limit</Label>
                          <div className="relative">
                            <DollarSign className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-slate-400" />
                            <Input
                              type="number"
                              value={budget}
                              onChange={(e) => handleCategoryBudgetChange(category, e.target.value)}
                              className="pl-7 h-8 text-sm"
                              min="0"
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>Spent: ${spent.toFixed(2)}</span>
                            <span className={`font-medium ${
                              status === 'over' ? 'text-red-600' :
                              status === 'warning' ? 'text-orange-600' :
                              'text-green-600'
                            }`}>
                              {progress.toFixed(1)}%
                            </span>
                          </div>
                          <Progress 
                            value={Math.min(100, progress)} 
                            className="h-2"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Budget Tips */}
          <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
            <CardContent className="p-6">
              <h4 className="font-semibold text-indigo-900 mb-3">💡 Budget Tips</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-indigo-700">
                <div>• Set realistic category limits based on your spending history</div>
                <div>• Review and adjust budgets monthly</div>
                <div>• Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings</div>
                <div>• Track daily to stay within limits</div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end pt-4 border-t">
            <Button 
              onClick={handleSave}
              disabled={isSaving}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8"
            >
              {isSaving ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Saving Budget...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Budget Settings
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BudgetModal;