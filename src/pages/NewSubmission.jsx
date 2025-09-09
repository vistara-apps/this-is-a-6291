import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ArgumentInputForm from '../components/ArgumentInputForm'
import FeedbackDisplay from '../components/FeedbackDisplay'
import { analyzeArgument } from '../services/aiService'
import { useAuth } from '../context/AuthContext'

const NewSubmission = () => {
  const [feedback, setFeedback] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [submission, setSubmission] = useState(null)
  const { user, incrementFeedbackCount } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (submissionData) => {
    if (!user) {
      alert('Please sign in to get feedback on your arguments.')
      return
    }

    if (user.feedbackCount >= user.maxFeedback && user.subscriptionStatus === 'free') {
      if (confirm('You have reached your free feedback limit. Would you like to upgrade to get unlimited feedback?')) {
        navigate('/pricing')
      }
      return
    }

    setIsLoading(true)
    setFeedback(null)

    try {
      const result = await analyzeArgument(submissionData.content, submissionData.analysisType)
      setFeedback(result)
      setSubmission(submissionData)
      
      // Save to localStorage for dashboard
      const newSubmission = {
        id: Date.now().toString(),
        ...submissionData,
        feedback: result,
        createdAt: new Date().toISOString()
      }
      
      const existing = JSON.parse(localStorage.getItem('debate_submissions') || '[]')
      const updated = [newSubmission, ...existing].slice(0, 50) // Keep last 50
      localStorage.setItem('debate_submissions', JSON.stringify(updated))
      
      // Increment user's feedback count
      incrementFeedbackCount()
      
    } catch (error) {
      console.error('Error getting feedback:', error)
      alert('Sorry, there was an error analyzing your argument. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewSubmission = () => {
    setFeedback(null)
    setSubmission(null)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Get AI Feedback on Your Argument
        </h1>
        <p className="text-gray-600">
          Submit your debate argument and receive detailed analysis on structure, logic, and persuasive power.
        </p>
      </div>

      {!feedback ? (
        <ArgumentInputForm onSubmit={handleSubmit} isLoading={isLoading} />
      ) : (
        <div className="space-y-6">
          {/* Submitted Argument */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Your Argument</h3>
              <button
                onClick={handleNewSubmission}
                className="btn-secondary"
              >
                Analyze New Argument
              </button>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-sm text-gray-600 mb-2">
                Analysis Type: <span className="font-medium capitalize">{submission?.analysisType}</span>
              </div>
              <p className="text-gray-800 leading-relaxed">
                {submission?.content}
              </p>
            </div>
          </div>

          {/* AI Feedback */}
          <FeedbackDisplay feedback={feedback} variant="detailed" />
        </div>
      )}
    </div>
  )
}

export default NewSubmission