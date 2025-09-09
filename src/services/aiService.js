import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-openai-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const analyzeArgument = async (argument, analysisType = 'comprehensive') => {
  try {
    const systemPrompts = {
      comprehensive: `You are an expert debate coach with years of experience training students for competitive debates. Analyze the provided argument comprehensively and provide detailed feedback in JSON format.

Your analysis should include:
1. Overall score (1-10)
2. Strengths (array of strings)
3. Areas for improvement (array of objects with title and description)
4. Logical fallacies detected (array of objects with type, severity, description, example quote, and suggestion)
5. Structure analysis (object with clarity score, organization score, and comments)
6. Detailed written feedback

Focus on:
- Logical reasoning and evidence
- Argument structure and flow
- Persuasive language
- Common debate fallacies
- Clarity and coherence
- Counter-argument consideration

Return valid JSON only.`,

      structure: `You are a debate coach focusing specifically on argument structure and flow. Analyze the provided argument's organization and provide feedback in JSON format.

Focus on:
- Opening statement effectiveness
- Point organization and transitions
- Logical sequence of ideas
- Conclusion strength
- Overall flow and coherence

Return JSON with: overallScore, strengths, improvements, structure (clarity, organization, comments), and detailed feedback.`,

      fallacies: `You are an expert in logical reasoning and fallacy detection. Analyze the provided argument specifically for logical fallacies and reasoning errors.

Focus on identifying:
- Formal fallacies (invalid logical structure)
- Informal fallacies (misleading arguments)
- Cognitive biases
- Weak evidence or reasoning
- Unsupported claims

Return JSON with: overallScore, fallacies (type, severity, description, example, suggestion), and detailed feedback focusing on logical reasoning.`
    }

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: systemPrompts[analysisType]
        },
        {
          role: 'user',
          content: `Please analyze this debate argument:\n\n${argument}`
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    const content = response.choices[0].message.content
    
    try {
      return JSON.parse(content)
    } catch (parseError) {
      // If JSON parsing fails, create a structured response
      return {
        overallScore: 7,
        strengths: ["Argument provided for analysis"],
        improvements: [
          {
            title: "API Response Format",
            description: "The AI response needs better formatting. Please try again."
          }
        ],
        fallacies: [],
        structure: {
          clarity: 7,
          organization: 7,
          comments: "Structure analysis in progress."
        },
        detailed: content
      }
    }
  } catch (error) {
    console.error('Error analyzing argument:', error)
    
    // Return mock data for demonstration
    return generateMockFeedback(argument, analysisType)
  }
}

// Mock feedback generator for demonstration when API is not available
const generateMockFeedback = (argument, analysisType) => {
  const baseScore = Math.floor(Math.random() * 3) + 6 // 6-8 range

  const mockFeedbacks = {
    comprehensive: {
      overallScore: baseScore,
      strengths: [
        "Clear position statement at the beginning",
        "Uses relevant examples to support points",
        "Acknowledges potential counterarguments"
      ],
      improvements: [
        {
          title: "Evidence Quality",
          description: "Consider adding more recent statistics or expert testimonials to strengthen your claims."
        },
        {
          title: "Counter-argument Refutation",
          description: "While you acknowledge opposing views, spend more time directly refuting them with evidence."
        }
      ],
      fallacies: [
        {
          type: "Appeal to Emotion",
          severity: "medium",
          description: "Using emotional language without sufficient logical backing",
          example: "This devastating policy will destroy families",
          suggestion: "Support emotional appeals with concrete evidence and logical reasoning"
        }
      ],
      structure: {
        clarity: baseScore,
        organization: baseScore - 1,
        comments: "Good overall structure with clear introduction and conclusion. Consider using more explicit transitions between main points."
      },
      detailed: `Your argument demonstrates a solid understanding of the topic and presents a clear position. The opening effectively establishes your stance, and you provide relevant supporting evidence throughout. 

**Strengths:**
- Strong opening statement that clearly establishes your position
- Good use of specific examples to illustrate your points
- Logical flow from premise to conclusion

**Areas for Growth:**
- Consider incorporating more recent data or expert opinions
- Strengthen your refutation of opposing viewpoints
- Use more explicit transition phrases to guide readers through your logic

**Overall Assessment:**
This is a well-constructed argument that would benefit from additional evidence and stronger counter-argument handling. With these improvements, it could be highly persuasive in a debate setting.`
    },
    
    structure: {
      overallScore: baseScore,
      strengths: [
        "Clear three-part structure (introduction, body, conclusion)",
        "Logical progression of ideas",
        "Strong opening hook"
      ],
      improvements: [
        {
          title: "Transition Quality",
          description: "Add clearer transitions between major points to improve flow."
        },
        {
          title: "Conclusion Strength",
          description: "Your conclusion could be more impactful with a stronger call to action."
        }
      ],
      structure: {
        clarity: baseScore,
        organization: baseScore,
        comments: "Well-organized argument with clear sections. The introduction effectively sets up your main points, and the body follows a logical sequence."
      },
      detailed: `**Structure Analysis:**

Your argument follows a clear organizational pattern that helps readers follow your reasoning. The introduction successfully establishes context and your position, while the body paragraphs each focus on distinct supporting points.

**Flow Assessment:**
- Opening: Strong and engaging
- Body: Logical progression with adequate support
- Closing: Adequate but could be more memorable

**Recommendations:**
Consider using more explicit signposting ("First," "Additionally," "Most importantly") to guide your audience through your reasoning. This is particularly important in oral debates where listeners can't re-read previous points.`
    },
    
    fallacies: {
      overallScore: baseScore,
      fallacies: [
        {
          type: "False Dichotomy",
          severity: "medium",
          description: "Presenting only two options when more alternatives exist",
          example: "We must choose between economic growth and environmental protection",
          suggestion: "Acknowledge that multiple approaches or middle-ground solutions may exist"
        },
        {
          type: "Hasty Generalization",
          severity: "low",
          description: "Drawing broad conclusions from limited examples",
          example: "Since this policy failed in one city, it will fail everywhere",
          suggestion: "Provide more comprehensive evidence before making broad claims"
        }
      ],
      detailed: `**Logical Analysis:**

Your argument demonstrates generally sound reasoning with a few areas where logical rigor could be improved. The main logical structure is valid, but some specific claims would benefit from more careful qualification.

**Fallacy Assessment:**
While your core reasoning is solid, there are a couple of instances where the logic could be tightened. The most significant issue is the presentation of false dichotomies - complex issues often have more than two solutions.

**Strengthening Your Logic:**
- Qualify absolute statements with appropriate limitations
- Consider alternative explanations for the evidence you present
- Acknowledge the complexity of the issues you're addressing

Overall, your reasoning is strong but would benefit from more nuanced treatment of complex topics.`
    }
  }

  return mockFeedbacks[analysisType] || mockFeedbacks.comprehensive
}