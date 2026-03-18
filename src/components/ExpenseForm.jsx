import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Plus, DollarSign, FileText, Tag, Calendar, Loader2 } from 'lucide-react';

const ExpenseForm = ({ onAddExpense }) => {
  const [formData, setFormData] = useState({ description: '', amount: '', category: 'food', date: new Date().toISOString().split('T')[0] });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const categories = [
    { value: 'food', label: '🍕 Food & Dining', color: 'from-orange-400 to-red-500' },
    { value: 'transportation', label: '🚗 Transportation', color: 'from-blue-400 to-blue-600' },
    { value: 'entertainment', label: '🎬 Entertainment', color: 'from-purple-400 to-pink-500' },
    { value: 'utilities', label: '⚡ Utilities', color: 'from-yellow-400 to-orange-500' },
    { value: 'healthcare', label: '🏥 Healthcare', color: 'from-green-400 to-emerald-500' },
    { value: 'shopping', label: '🛍️ Shopping', color: 'from-pink-400 to-rose-500' },
    { value: 'education', label: '📚 Education', color: 'from-indigo-400 to-purple-500' },
    { value: 'other', label: '📦 Other', color: 'from-gray-400 to-slate-500' }
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.amount || parseFloat(formData.amount) <= 0) newErrors.amount = 'Valid amount is required';
    if (parseFloat(formData.amount) > 10000) newErrors.amount = 'Amount seems too high';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    onAddExpense({
      ...formData,
      amount: parseFloat(formData.amount)
    });
    
    setFormData({ description: '', amount: '', category: 'food', date: new Date().toISOString().split('T')[0] });
    setIsSubmitting(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const selectedCategory = categories.find(cat => cat.value === formData.category);

  return (
    <Card className="mb-6 shadow-lg border-0 bg-gradient-to-br from-white to-slate-50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
            <Plus className="w-4 h-4 text-white" />
          </div>
          Add New Expense
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Description Field */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Description
            </Label>
            <Input
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="What did you spend on?"
              className={`h-11 transition-all duration-200 ${errors.description ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
              required
            />
            {errors.description && <p className="text-sm text-red-500 animate-in slide-in-from-top-1">{errors.description}</p>}
          </div>

          {/* Amount and Date Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-sm font-medium flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Amount
              </Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="amount"
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  max="10000"
                  className={`pl-10 h-11 transition-all duration-200 ${errors.amount ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
                  required
                />
              </div>
              {errors.amount && <p className="text-sm text-red-500 animate-in slide-in-from-top-1">{errors.amount}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="date" className="text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Date
              </Label>
              <Input
                id="date"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="h-11 focus:border-blue-500"
                required
              />
            </div>
          </div>

          {/* Category Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Category
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: category.value })}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 text-left hover:scale-105 ${
                    formData.category === category.value
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${category.color} mb-1`} />
                  <p className="text-xs font-medium truncate">{category.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adding Expense...
              </>
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" />
                Add Expense
              </>
            )}
          </Button>
        </form>

        {/* Quick Stats */}
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
          <p className="text-sm text-blue-700 font-medium mb-1">💡 Quick Tip</p>
          <p className="text-xs text-blue-600">
            Selected category: <span className="font-semibold">{selectedCategory?.label}</span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExpenseForm;