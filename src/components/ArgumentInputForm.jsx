import React, { useState } from 'react'
import { Send, FileText, Zap } from 'lucide-react'

const ArgumentInputForm = ({ onSubmit, isLoading }) => {
  const [argument, setArgument] = useState('')
  const [analysisType, setAnalysisType] = useState('comprehensive')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!argument.trim()) return
    
    onSubmit({
      content: argument,
      analysisType,
      inputType: 'text'
    })
  }

  const analysisTypes = [
    {
      value: 'comprehensive',
      label: 'Comprehensive Analysis',
      description: 'Full feedback on argument strength, structure, and fallacies',
      icon: FileText
    },
    {
      value: 'structure',
      label: 'Structure & Flow',
      description: 'Focus on organization and logical flow',
      icon: FileText
    },
    {
      value: 'fallacies',
      label: 'Fallacy Detection',
      description: 'Identify logical fallacies and reasoning errors',
      icon: Zap
    }
  ]

  return (
    <div className="card">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Analysis Type Selection */}
        <div>
          <label className="block text-lg font-semibold text-gray-900 mb-4">
            Choose Analysis Type
          </label>
          <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-3">
            {analysisTypes.map((type) => (
              <label
                key={type.value}
                className={`cursor-pointer p-4 border-2 rounded-lg transition-all duration-200 ${
                  analysisType === type.value
                    ? 'border-primary bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="analysisType"
                  value={type.value}
                  checked={analysisType === type.value}
                  onChange={(e) => setAnalysisType(e.target.value)}
                  className="sr-only"
                />
                <div className="flex items-start space-x-3">
                  <type.icon className={`w-5 h-5 mt-0.5 ${
                    analysisType === type.value ? 'text-primary' : 'text-gray-400'
                  }`} />
                  <div>
                    <div className={`font-medium ${
                      analysisType === type.value ? 'text-primary' : 'text-gray-900'
                    }`}>
                      {type.label}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {type.description}
                    </div>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Argument Input */}
        <div>
          <label htmlFor="argument" className="block text-lg font-semibold text-gray-900 mb-2">
            Your Argument
          </label>
          <p className="text-sm text-gray-600 mb-4">
            Paste or type your debate argument, speech, or case below. The more detailed, the better the feedback.
          </p>
          <textarea
            id="argument"
            value={argument}
            onChange={(e) => setArgument(e.target.value)}
            placeholder="Example: I argue that renewable energy should be prioritized over fossil fuels because..."
            className="textarea-field min-h-[200px]"
            required
          />
          <div className="text-sm text-gray-500 mt-2">
            {argument.length} characters
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !argument.trim()}
          className="w-full btn-primary flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Get AI Feedback</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default ArgumentInputForm