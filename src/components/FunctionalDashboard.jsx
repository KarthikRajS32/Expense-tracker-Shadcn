import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import AnimatedPieChart from './ui/animated-pie-chart';
import ProfileModal from './ProfileModal';
import SettingsModal from './SettingsModal';
import BudgetModal from './BudgetModal';
import { 
  TrendingUp, TrendingDown, DollarSign, CreditCard, PieChart, BarChart3, 
  Calendar, Filter, Download, Settings, Bell, Search, Plus, Target,
  Wallet, Receipt, ArrowUpRight, ArrowDownRight, Zap, Shield, Award,
  Trash2, Edit3, Eye, FileText, Tag, LogOut, User
} from 'lucide-react';

const FunctionalDashboard = ({ user, onLogout }) => {
  const [expenses, setExpenses] = useState([
    { id: 1, description: 'Grocery Shopping', amount: 85.50, category: 'food', date: '2024-01-15' },
    { id: 2, description: 'Gas Station', amount: 45.00, category: 'transportation', date: '2024-01-14' },
    { id: 3, description: 'Netflix Subscription', amount: 15.99, category: 'entertainment', date: '2024-01-13' },
    { id: 4, description: 'Electricity Bill', amount: 120.00, category: 'utilities', date: '2024-01-12' },
    { id: 5, description: 'Doctor Visit', amount: 200.00, category: 'healthcare', date: '2024-01-11' },
    { id: 6, description: 'Amazon Purchase', amount: 67.89, category: 'shopping', date: '2024-01-10' },
    { id: 7, description: 'Online Course', amount: 99.00, category: 'education', date: '2024-01-09' },
    { id: 8, description: 'Coffee Shop', amount: 12.50, category: 'food', date: '2024-01-08' }
  ]);

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'food',
    date: new Date().toISOString().split('T')[0]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [monthlyBudget, setMonthlyBudget] = useState(2500);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [userData, setUserData] = useState({
    ...user,
    avatar: null,
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    joinDate: 'January 2024',
    membershipType: 'Premium'
  });
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'warning', message: 'You\'ve exceeded your food budget by 15%', time: '2 hours ago', read: false },
    { id: 2, type: 'success', message: 'Monthly savings goal achieved!', time: '1 day ago', read: false },
    { id: 3, type: 'info', message: 'New expense category suggestion available', time: '3 days ago', read: true },
    { id: 4, type: 'warning', message: 'Large expense detected: $200 healthcare', time: '5 days ago', read: true }
  ]);

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const clearAllNotifications = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'warning': return '⚠️';
      case 'success': return '✅';
      case 'info': return 'ℹ️';
      default: return '📢';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'warning': return 'border-l-orange-500 bg-orange-50';
      case 'success': return 'border-l-green-500 bg-green-50';
      case 'info': return 'border-l-blue-500 bg-blue-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.notification-dropdown')) {
        setShowNotifications(false);
      }
      if (!event.target.closest('.profile-dropdown')) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

  // Calculations
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budgetUsed = (totalExpenses / monthlyBudget) * 100;
  
  const categoryData = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const topCategories = Object.entries(categoryData)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  // Filtered expenses
  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || expense.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = [
    {
      title: 'Total Spent',
      value: `$${totalExpenses.toFixed(2)}`,
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Monthly Budget',
      value: `$${monthlyBudget.toFixed(2)}`,
      change: `${budgetUsed.toFixed(1)}% used`,
      trend: budgetUsed > 80 ? 'up' : 'down',
      icon: Target,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Avg. Daily Spend',
      value: `$${(totalExpenses / 30).toFixed(2)}`,
      change: '-5.2%',
      trend: 'down',
      icon: Calendar,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Transactions',
      value: expenses.length.toString(),
      change: '+8 this week',
      trend: 'up',
      icon: Receipt,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;
    
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newExpense = {
      id: Date.now(),
      description: formData.description,
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: formData.date
    };
    
    setExpenses([newExpense, ...expenses]);
    setFormData({
      description: '',
      amount: '',
      category: 'food',
      date: new Date().toISOString().split('T')[0]
    });
    setIsSubmitting(false);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getCategoryColor = (category) => {
    const categoryObj = categories.find(cat => cat.value === category);
    return categoryObj ? categoryObj.color : 'from-gray-400 to-slate-500';
  };

  const exportData = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Date,Description,Category,Amount\n"
      + expenses.map(e => `${e.date},${e.description},${e.category},${e.amount}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "expenses.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    ExpenseTracker Pro
                  </h1>
                  <p className="text-sm text-slate-500">Advanced Financial Management</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Enhanced Search */}
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 bg-slate-100/50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all hover:bg-white focus:bg-white"
                />
                {searchTerm && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-lg z-50 max-h-64 overflow-y-auto">
                    <div className="p-2">
                      <p className="text-xs text-slate-500 px-3 py-2 font-medium">Search Results ({filteredExpenses.length})</p>
                      {filteredExpenses.slice(0, 5).map((expense) => (
                        <div key={expense.id} className="flex items-center space-x-3 px-3 py-2 hover:bg-slate-50 rounded-lg cursor-pointer">
                          <div className={`w-8 h-8 bg-gradient-to-br ${getCategoryColor(expense.category)} rounded-lg flex items-center justify-center`}>
                            <span className="text-white text-xs font-medium">
                              {expense.category.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-slate-900">{expense.description}</p>
                            <p className="text-xs text-slate-500">{expense.date} • ${expense.amount.toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                      {filteredExpenses.length === 0 && (
                        <p className="text-sm text-slate-500 px-3 py-4 text-center">No transactions found</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Enhanced Notifications */}
              <div className="relative notification-dropdown">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="relative hover:bg-slate-50"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                      {unreadCount}
                    </span>
                  )}
                </Button>
                
                {showNotifications && (
                  <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-lg z-50 animate-in slide-in-from-top-2">
                    <div className="p-4 border-b border-slate-200">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-slate-900">Notifications</h3>
                        <Button variant="ghost" size="sm" onClick={clearAllNotifications}>
                          Mark all read
                        </Button>
                      </div>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div 
                          key={notification.id}
                          className={`p-4 border-l-4 ${getNotificationColor(notification.type)} ${!notification.read ? 'bg-opacity-100' : 'bg-opacity-50'} hover:bg-opacity-75 cursor-pointer transition-all`}
                          onClick={() => markNotificationAsRead(notification.id)}
                        >
                          <div className="flex items-start space-x-3">
                            <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                            <div className="flex-1">
                              <p className={`text-sm ${!notification.read ? 'font-medium text-slate-900' : 'text-slate-600'}`}>
                                {notification.message}
                              </p>
                              <p className="text-xs text-slate-500 mt-1">{notification.time}</p>
                            </div>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Enhanced Profile Menu */}
              <div className="relative profile-dropdown">
                <div className="flex items-center space-x-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium">{userData.name}</p>
                    <p className="text-xs text-slate-500">Premium Member</p>
                  </div>
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg overflow-hidden"
                  >
                    {userData.avatar ? (
                      <img src={userData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-white font-semibold text-sm">{userData.name.charAt(0)}</span>
                    )}
                  </button>
                </div>
                
                {showProfileMenu && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-lg z-50 animate-in slide-in-from-top-2">
                    <div className="p-4 border-b border-slate-200">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center overflow-hidden">
                          {userData.avatar ? (
                            <img src={userData.avatar} alt="Avatar" className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-white font-semibold">{userData.name.charAt(0)}</span>
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{userData.name}</p>
                          <p className="text-sm text-slate-500">{userData.email}</p>
                          <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full mt-1">
                            {userData.membershipType}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-2">
                      <button 
                        onClick={() => {
                          setShowProfileModal(true);
                          setShowProfileMenu(false);
                        }}
                        className="w-full flex items-center space-x-3 px-3 py-2 hover:bg-slate-50 rounded-lg transition-colors"
                      >
                        <User className="w-4 h-4 text-slate-500" />
                        <span className="text-sm text-slate-700">Profile Settings</span>
                      </button>
                      <button 
                        onClick={() => {
                          setShowSettingsModal(true);
                          setShowProfileMenu(false);
                        }}
                        className="w-full flex items-center space-x-3 px-3 py-2 hover:bg-slate-50 rounded-lg transition-colors"
                      >
                        <Settings className="w-4 h-4 text-slate-500" />
                        <span className="text-sm text-slate-700">Preferences</span>
                      </button>
                      <button 
                        onClick={() => {
                          setShowBudgetModal(true);
                          setShowProfileMenu(false);
                        }}
                        className="w-full flex items-center space-x-3 px-3 py-2 hover:bg-slate-50 rounded-lg transition-colors"
                      >
                        <Target className="w-4 h-4 text-slate-500" />
                        <span className="text-sm text-slate-700">Budget Settings</span>
                      </button>
                      <button 
                        onClick={exportData}
                        className="w-full flex items-center space-x-3 px-3 py-2 hover:bg-slate-50 rounded-lg transition-colors"
                      >
                        <Download className="w-4 h-4 text-slate-500" />
                        <span className="text-sm text-slate-700">Export Data</span>
                      </button>
                      <hr className="my-2" />
                      <button 
                        onClick={onLogout}
                        className="w-full flex items-center space-x-3 px-3 py-2 hover:bg-red-50 rounded-lg transition-colors text-red-600"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    <div className={`flex items-center mt-2 text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                      {stat.change}
                    </div>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Budget Progress */}
        <Card className="mb-8 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-600" />
              Monthly Budget Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Budget Usage</span>
                <span className="text-sm text-slate-600">${totalExpenses.toFixed(2)} / ${monthlyBudget.toFixed(2)}</span>
              </div>
              <Progress value={budgetUsed} className="h-3" />
              <div className="flex justify-between text-xs text-slate-500">
                <span>0%</span>
                <span className={budgetUsed > 80 ? 'text-red-500 font-medium' : ''}>{budgetUsed.toFixed(1)}%</span>
                <span>100%</span>
              </div>
              {budgetUsed > 80 && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <Shield className="w-4 h-4 text-red-500" />
                  <span className="text-sm text-red-700">Warning: You're approaching your budget limit</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Add Expense Form */}
          <div className="xl:col-span-1">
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
                <form onSubmit={handleAddExpense} className="space-y-4">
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
                      className="h-11"
                      required
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="amount" className="text-sm font-medium flex items-center gap-2">
                        <DollarSign className="w-4 h-4" />
                        Amount
                      </Label>
                      <Input
                        id="amount"
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                        className="h-11"
                        required
                      />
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
                        className="h-11"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      Category
                    </Label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full h-11 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      {categories.map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Zap className="mr-2 h-4 w-4 animate-spin" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Expense
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Spending Analytics */}
          <div className="xl:col-span-1">
            <Card className="bg-gradient-to-br from-white to-slate-50 border-0 shadow-lg h-fit">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-purple-600" />
                  Spending Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AnimatedPieChart 
                  data={topCategories.map(([category, amount]) => ({
                    label: category,
                    value: amount
                  }))}
                  size={280}
                />
              </CardContent>
            </Card>
          </div>

          {/* Expense List */}
          <div className="xl:col-span-2">
            <Card className="h-fit">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Receipt className="w-5 h-5" />
                  Recent Transactions ({filteredExpenses.length})
                </CardTitle>
                <div className="flex gap-2">
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="px-3 py-1 border border-slate-300 rounded-lg text-sm"
                  >
                    <option value="all">All Categories</option>
                    {categories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                  <Button variant="outline" size="sm" onClick={exportData}>
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredExpenses.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-slate-500">No expenses found matching your criteria.</p>
                    </div>
                  ) : (
                    filteredExpenses.map((expense) => (
                      <div
                        key={expense.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors duration-200"
                      >
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 bg-gradient-to-br ${getCategoryColor(expense.category)} rounded-lg flex items-center justify-center`}>
                            <span className="text-white text-sm font-medium">
                              {expense.category.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{expense.description}</p>
                            <p className="text-sm text-slate-500 capitalize">{expense.category} • {expense.date}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <span className="text-lg font-semibold text-slate-900">
                            ${expense.amount.toFixed(2)}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteExpense(expense.id)}
                            className="text-red-600 hover:text-red-800 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Modals */}
      <ProfileModal 
        user={userData}
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        onUpdateUser={setUserData}
      />
      
      <SettingsModal 
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
      />
      
      <BudgetModal 
        isOpen={showBudgetModal}
        onClose={() => setShowBudgetModal(false)}
        monthlyBudget={monthlyBudget}
        setMonthlyBudget={setMonthlyBudget}
        expenses={expenses}
      />
    </div>
  );
};

export default FunctionalDashboard;