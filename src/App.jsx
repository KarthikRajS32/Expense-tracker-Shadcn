import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import Signup from './components/Signup'
import Dashboard from './components/Dashboard'

const App = () => {
  const [currentView, setCurrentView] = useState('login')
  const [user, setUser] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setCurrentView('dashboard')
    }
  }, [])

  const handleLogin = (email) => {
    const userData = { email, name: email.split('@')[0] }
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setCurrentView('dashboard')
  }

  const handleSignup = (email, name) => {
    const userData = { email, name }
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    setCurrentView('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    setCurrentView('login')
  }

  if (currentView === 'login') {
    return (
      <Login 
        onLogin={handleLogin}
        onSwitchToSignup={() => setCurrentView('signup')}
      />
    )
  }

  if (currentView === 'signup') {
    return (
      <Signup 
        onSignup={handleSignup}
        onSwitchToLogin={() => setCurrentView('login')}
      />
    )
  }

  return (
    <Dashboard 
      user={user}
      onLogout={handleLogout}
    />
  )
}

export default App
