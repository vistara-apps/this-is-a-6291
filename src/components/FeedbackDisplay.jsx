import React from 'react'
import ReactMarkdown from 'react-markdown'
import { CheckCircle, AlertCircle, XCircle, Lightbulb, TrendingUp, AlertTriangle } from 'lucide-react'

const FeedbackDisplay = ({ feedback, variant = 'detailed' }) => {
  if (!feedback) return null

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return <XCircle className="w-5 h-5 text-red-500" />
      case 'medium':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case 'low':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />
      default:
        return <CheckCircle className="w-5 h-5 text-green-500" />
    }
  }

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBg = (score) => {
    if (score >= 8) return 'bg-green-100'
    if (score >= 6) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  if (variant === 'summary') {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Feedback Summary</h3>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${getScoreBg(feedback.overallScore)}`}>
            <span className={getScoreColor(feedback.overallScore)}>
              Score: {feedback.overallScore}/10
            </span>
          </div>
        </div>
        <p className="text-gray-700 leading-relaxed">
          {feedback.summary}
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Overall Score */}
      <div className="card">
        <div className="text-center">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full text-3xl font-bold ${getScoreBg(feedback.overallScore)}`}>
            <span className={getScoreColor(feedback.overallScore)}>
              {feedback.overallScore}
            </span>
          </div>
          <h2 className="text-2xl font-semibold mt-4 mb-2">Overall Argument Score</h2>
          <p className="text-gray-600">
            {feedback.overallScore >= 8 ? 'Excellent argument!' : 
             feedback.overallScore >= 6 ? 'Good argument with room for improvement' : 
             'Needs significant improvement'}
          </p>
        </div>
      </div>

      {/* Strengths */}
      {feedback.strengths && feedback.strengths.length > 0 && (
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="w-6 h-6 text-green-500" />
            <h3 className="text-xl font-semibold">Strengths</h3>
          </div>
          <ul className="space-y-2">
            {feedback.strengths.map((strength, index) => (
              <li key={index} className="flex items-start space-x-3">
                <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                <span className="text-gray-700">{strength}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Areas for Improvement */}
      {feedback.improvements && feedback.improvements.length > 0 && (
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="w-6 h-6 text-blue-500" />
            <h3 className="text-xl font-semibold">Areas for Improvement</h3>
          </div>
          <ul className="space-y-3">
            {feedback.improvements.map((improvement, index) => (
              <li key={index} className="flex items-start space-x-3">
                <Lightbulb className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900">{improvement.title}</div>
                  <div className="text-gray-700 mt-1">{improvement.description}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Fallacies Detected */}
      {feedback.fallacies && feedback.fallacies.length > 0 && (
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            <h3 className="text-xl font-semibold">Logical Fallacies Detected</h3>
          </div>
          <div className="space-y-4">
            {feedback.fallacies.map((fallacy, index) => (
              <div key={index} className="border border-red-200 rounded-lg p-4 bg-red-50">
                <div className="flex items-start space-x-3">
                  {getSeverityIcon(fallacy.severity)}
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{fallacy.type}</div>
                    <div className="text-gray-700 mt-1">{fallacy.description}</div>
                    <div className="text-sm text-gray-600 mt-2 italic">
                      "{fallacy.example}"
                    </div>
                    <div className="text-sm text-blue-600 mt-2">
                      <strong>How to fix:</strong> {fallacy.suggestion}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Structure Analysis */}
      {feedback.structure && (
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <FileText className="w-6 h-6 text-purple-500" />
            <h3 className="text-xl font-semibold">Structure Analysis</h3>
          </div>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Clarity Score: {feedback.structure.clarity}/10</h4>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(feedback.structure.clarity / 10) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Organization Score: {feedback.structure.organization}/10</h4>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(feedback.structure.organization / 10) * 100}%` }}
                />
              </div>
            </div>
            <p className="text-gray-700">{feedback.structure.comments}</p>
          </div>
        </div>
      )}

      {/* Detailed Feedback */}
      {feedback.detailed && (
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Detailed Analysis</h3>
          <div className="prose prose-sm max-w-none">
            <ReactMarkdown>{feedback.detailed}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  )
}

export default FeedbackDisplay