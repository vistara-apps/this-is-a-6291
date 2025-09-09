import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, TrendingUp, Award, Clock, FileText } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()
  const [recentSubmissions, setRecentSubmissions] = useState([])

  useEffect(() => {
    // Load recent submissions from localStorage
    const saved = localStorage.getItem('debate_submissions')
    if (saved) {
      const submissions = JSON.parse(saved)
      setRecentSubmissions(submissions.slice(0, 5)) // Show latest 5
    }
  }, [])

  const stats = [
    {
      label: 'Total Feedback Sessions',
      value: user?.feedbackCount || 0,
      icon: FileText,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      label: 'Average Score',
      value: recentSubmissions.length > 0 
        ? Math.round(recentSubmissions.reduce((acc, sub) => acc + (sub.feedback?.overallScore || 0), 0) / recentSubmissions.length)
        : 0,
      icon: TrendingUp,
      color: 'text-green-600 bg-green-100'
    },
    {
      label: 'Best Score',
      value: recentSubmissions.length > 0 
        ? Math.max(...recentSubmissions.map(sub => sub.feedback?.overallScore || 0))
        : 0,
      icon: Award,
      color: 'text-yellow-600 bg-yellow-100'
    }
  ]

  if (!user) {
    return (
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            AI Debate Coach
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-7">
            Sharpen your arguments, win more debates. Get AI-powered feedback on your debate arguments and structure.
          </p>
          
          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 mb-12">
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Argument Analysis</h3>
              <p className="text-gray-600">
                Get detailed feedback on argument clarity, logic, and persuasive power.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Structure Review</h3>
              <p className="text-gray-600">
                Improve your debate organization and flow for maximum impact.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fallacy Detection</h3>
              <p className="text-gray-600">
                Identify and fix logical fallacies to build stronger arguments.
              </p>
            </div>
          </div>

          <Link to="/new-submission" className="btn-primary inline-flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>Try Free Analysis</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user.email.split('@')[0]}!
        </h1>
        <p className="text-gray-600">
          Ready to improve your debate skills? Get AI-powered feedback on your arguments.
        </p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              to="/new-submission"
              className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
            >
              <Plus className="w-5 h-5 text-primary mr-3" />
              <div>
                <div className="font-medium">New Analysis</div>
                <div className="text-sm text-gray-600">Submit a new argument for feedback</div>
              </div>
            </Link>
            <Link
              to="/pricing"
              className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
            >
              <TrendingUp className="w-5 h-5 text-accent mr-3" />
              <div>
                <div className="font-medium">Upgrade Plan</div>
                <div className="text-sm text-gray-600">Get unlimited feedback sessions</div>
              </div>
            </Link>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Usage Status</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-medium mb-2">
                <span>Feedback Sessions</span>
                <span>{user.feedbackCount}/{user.maxFeedback === Infinity ? '∞' : user.maxFeedback}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: user.maxFeedback === Infinity 
                      ? '100%' 
                      : `${Math.min((user.feedbackCount / user.maxFeedback) * 100, 100)}%` 
                  }}
                />
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Plan: <span className="font-medium capitalize">{user.subscriptionStatus}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Submissions */}
      {recentSubmissions.length > 0 && (
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Recent Submissions</h3>
          <div className="space-y-4">
            {recentSubmissions.map((submission, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">
                    {submission.content.substring(0, 80)}...
                  </div>
                  <div className="text-sm text-gray-600 mt-1 flex items-center space-x-4">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {new Date(submission.createdAt).toLocaleDateString()}
                    </span>
                    <span className="capitalize">{submission.analysisType}</span>
                  </div>
                </div>
                {submission.feedback && (
                  <div className="ml-4">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      submission.feedback.overallScore >= 8 ? 'bg-green-100 text-green-800' :
                      submission.feedback.overallScore >= 6 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {submission.feedback.overallScore}/10
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard