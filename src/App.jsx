import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import NewSubmission from './pages/NewSubmission'
import Pricing from './pages/Pricing'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-bg">
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new-submission" element={<NewSubmission />} />
            <Route path="/pricing" element={<Pricing />} />
          </Routes>
        </AppShell>
      </div>
    </AuthProvider>
  )
}

export default App