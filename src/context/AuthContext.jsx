import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate checking for existing session
    const savedUser = localStorage.getItem('debate_coach_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simulate login - in real app, this would call your auth API
    const mockUser = {
      id: '1',
      email,
      subscriptionStatus: 'free',
      feedbackCount: 0,
      maxFeedback: 1,
      createdAt: new Date().toISOString()
    }
    setUser(mockUser)
    localStorage.setItem('debate_coach_user', JSON.stringify(mockUser))
    return mockUser
  }

  const signup = async (email, password) => {
    // Simulate signup
    const mockUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      subscriptionStatus: 'free',
      feedbackCount: 0,
      maxFeedback: 1,
      createdAt: new Date().toISOString()
    }
    setUser(mockUser)
    localStorage.setItem('debate_coach_user', JSON.stringify(mockUser))
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('debate_coach_user')
  }

  const updateSubscription = (status) => {
    const updatedUser = {
      ...user,
      subscriptionStatus: status,
      maxFeedback: status === 'premium' ? Infinity : status === 'basic' ? 5 : 1
    }
    setUser(updatedUser)
    localStorage.setItem('debate_coach_user', JSON.stringify(updatedUser))
  }

  const incrementFeedbackCount = () => {
    const updatedUser = {
      ...user,
      feedbackCount: user.feedbackCount + 1
    }
    setUser(updatedUser)
    localStorage.setItem('debate_coach_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    isLoading,
    login,
    signup,
    logout,
    updateSubscription,
    incrementFeedbackCount
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}