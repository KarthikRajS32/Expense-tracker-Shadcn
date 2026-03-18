import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { X, Settings, Bell, Shield, Palette, Globe, DollarSign, Save } from 'lucide-react';

const SettingsModal = ({ isOpen, onClose }) => {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      budgetAlerts: true,
      weeklyReports: false
    },
    privacy: {
      profileVisible: true,
      dataSharing: false,
      analytics: true
    },
    appearance: {
      theme: 'light',
      currency: 'USD',
      language: 'en'
    },
    budget: {
      monthlyLimit: 2500,
      warningThreshold: 80,
      categories: true
    }
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleToggle = (section, key) => {
    setSettings({
      ...settings,
      [section]: {
        ...settings[section],
        [key]: !settings[section][key]
      }
    });
  };

  const handleChange = (section, key, value) => {
    setSettings({
      ...settings,
      [section]: {
        ...settings[section],
        [key]: value
      }
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-300">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <Settings className="w-6 h-6" />
            Settings & Preferences
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </CardHeader>
        
        <CardContent className="space-y-8">
          {/* Notifications */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b">
              <Bell className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold">Notifications</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-slate-600">Receive updates via email</p>
                </div>
                <button
                  onClick={() => handleToggle('notifications', 'email')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.notifications.email ? 'bg-blue-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${settings.notifications.email ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-slate-600">Browser notifications</p>
                </div>
                <button
                  onClick={() => handleToggle('notifications', 'push')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.notifications.push ? 'bg-blue-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${settings.notifications.push ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">Budget Alerts</p>
                  <p className="text-sm text-slate-600">Overspending warnings</p>
                </div>
                <button
                  onClick={() => handleToggle('notifications', 'budgetAlerts')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.notifications.budgetAlerts ? 'bg-blue-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${settings.notifications.budgetAlerts ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">Weekly Reports</p>
                  <p className="text-sm text-slate-600">Spending summaries</p>
                </div>
                <button
                  onClick={() => handleToggle('notifications', 'weeklyReports')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.notifications.weeklyReports ? 'bg-blue-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${settings.notifications.weeklyReports ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Privacy */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b">
              <Shield className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold">Privacy & Security</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">Profile Visibility</p>
                  <p className="text-sm text-slate-600">Show profile to others</p>
                </div>
                <button
                  onClick={() => handleToggle('privacy', 'profileVisible')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.privacy.profileVisible ? 'bg-green-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${settings.privacy.profileVisible ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium">Data Sharing</p>
                  <p className="text-sm text-slate-600">Share anonymized data</p>
                </div>
                <button
                  onClick={() => handleToggle('privacy', 'dataSharing')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${settings.privacy.dataSharing ? 'bg-green-600' : 'bg-slate-300'}`}
                >
                  <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform ${settings.privacy.dataSharing ? 'translate-x-6' : 'translate-x-0.5'}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Appearance */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b">
              <Palette className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-semibold">Appearance</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Theme</Label>
                <select
                  value={settings.appearance.theme}
                  onChange={(e) => handleChange('appearance', 'theme', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label>Currency</Label>
                <select
                  value={settings.appearance.currency}
                  onChange={(e) => handleChange('appearance', 'currency', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="JPY">JPY (¥)</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label>Language</Label>
                <select
                  value={settings.appearance.language}
                  onChange={(e) => handleChange('appearance', 'language', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
            </div>
          </div>

          {/* Budget Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b">
              <DollarSign className="w-5 h-5 text-orange-600" />
              <h3 className="text-lg font-semibold">Budget Settings</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Monthly Budget Limit</Label>
                <input
                  type="number"
                  value={settings.budget.monthlyLimit}
                  onChange={(e) => handleChange('budget', 'monthlyLimit', parseInt(e.target.value))}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Warning Threshold (%)</Label>
                <input
                  type="number"
                  min="50"
                  max="100"
                  value={settings.budget.warningThreshold}
                  onChange={(e) => handleChange('budget', 'warningThreshold', parseInt(e.target.value))}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4 border-t">
            <Button 
              onClick={handleSave}
              disabled={isSaving}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-8"
            >
              {isSaving ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Settings
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsModal;