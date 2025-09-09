import React from 'react'
import { Check, Star, Zap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Pricing = () => {
  const { user, updateSubscription } = useAuth()

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for trying out our AI feedback',
      features: [
        '1 feedback session',
        'Basic argument analysis',
        'Fallacy detection',
        'Email support'
      ],
      buttonText: 'Current Plan',
      popular: false,
      value: 'free'
    },
    {
      name: 'Basic',
      price: '$5',
      period: 'month',
      description: 'Great for regular practice and improvement',
      features: [
        '5 feedback sessions per month',
        'Comprehensive analysis',
        'Structure & flow review',
        'Fallacy detection',
        'Priority email support',
        'Progress tracking'
      ],
      buttonText: 'Upgrade to Basic',
      popular: false,
      value: 'basic'
    },
    {
      name: 'Premium',
      price: '$10',
      period: 'month',
      description: 'Unlimited feedback for serious debaters',
      features: [
        'Unlimited feedback sessions',
        'All analysis types',
        'Advanced AI insights',
        'Custom analysis prompts',
        'Priority support',
        'Progress analytics',
        'Export feedback reports'
      ],
      buttonText: 'Upgrade to Premium',
      popular: true,
      value: 'premium'
    }
  ]

  const handleUpgrade = (planValue) => {
    if (!user) {
      alert('Please sign in to upgrade your plan.')
      return
    }

    // Simulate payment processing
    if (confirm(`Upgrade to ${planValue} plan? This is a demo - no real payment will be processed.`)) {
      updateSubscription(planValue)
      alert(`Successfully upgraded to ${planValue} plan! This is a demo environment.`)
    }
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Choose Your Plan
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Get the feedback you need to become a better debater. All plans include our core AI analysis features.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative card ${
              plan.popular ? 'border-2 border-primary' : 'border border-gray-200'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Star className="w-4 h-4" />
                  <span>Most Popular</span>
                </div>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600">/{plan.period}</span>
              </div>
              <p className="text-gray-600">{plan.description}</p>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleUpgrade(plan.value)}
              disabled={user?.subscriptionStatus === plan.value}
              className={`w-full py-3 px-4 rounded-md font-semibold transition-colors duration-200 ${
                user?.subscriptionStatus === plan.value
                  ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                  : plan.popular
                  ? 'btn-primary'
                  : 'btn-secondary hover:bg-gray-300'
              }`}
            >
              {user?.subscriptionStatus === plan.value ? 'Current Plan' : plan.buttonText}
            </button>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              How accurate is the AI feedback?
            </h3>
            <p className="text-gray-700">
              Our AI is trained on thousands of debate arguments and uses advanced language models to provide feedback comparable to experienced debate coaches. While it's very accurate, we always recommend combining AI feedback with human coaching for best results.
            </p>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Can I cancel my subscription anytime?
            </h3>
            <p className="text-gray-700">
              Yes, you can cancel your subscription at any time. You'll continue to have access to your plan features until the end of your billing period.
            </p>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              What types of debates does this work for?
            </h3>
            <p className="text-gray-700">
              Our AI works for all debate formats including parliamentary, policy, Lincoln-Douglas, public forum, and casual debates. It analyzes argument structure, logic, and persuasive techniques universally.
            </p>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Is my argument data secure?
            </h3>
            <p className="text-gray-700">
              Yes, we take privacy seriously. Your arguments are encrypted and stored securely. We use them only to provide you feedback and improve our AI models (anonymized).
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing