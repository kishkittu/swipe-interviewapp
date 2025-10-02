// Mock AI service - replace with actual AI API integration
const MOCK_QUESTIONS = {
  easy: [
    "What is the difference between let, const, and var in JavaScript?",
    "Explain what React components are and how they work.",
    "What is the purpose of the useState hook in React?",
    "What is the difference between == and === in JavaScript?",
  ],
  medium: [
    "Explain the concept of closures in JavaScript with an example.",
    "What is the virtual DOM in React and why is it useful?",
    "How would you optimize a React application's performance?",
    "Explain the difference between SQL and NoSQL databases.",
  ],
  hard: [
    "Design a system to handle real-time notifications for millions of users.",
    "Explain how you would implement authentication and authorization in a full-stack application.",
    "How would you handle database migrations in a production environment?",
    "Design a caching strategy for a high-traffic web application.",
  ]
}

export const generateQuestions = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const questions = [
    { 
      id: 1, 
      text: MOCK_QUESTIONS.easy[Math.floor(Math.random() * MOCK_QUESTIONS.easy.length)], 
      difficulty: 'easy' 
    },
    { 
      id: 2, 
      text: MOCK_QUESTIONS.easy[Math.floor(Math.random() * MOCK_QUESTIONS.easy.length)], 
      difficulty: 'easy' 
    },
    { 
      id: 3, 
      text: MOCK_QUESTIONS.medium[Math.floor(Math.random() * MOCK_QUESTIONS.medium.length)], 
      difficulty: 'medium' 
    },
    { 
      id: 4, 
      text: MOCK_QUESTIONS.medium[Math.floor(Math.random() * MOCK_QUESTIONS.medium.length)], 
      difficulty: 'medium' 
    },
    { 
      id: 5, 
      text: MOCK_QUESTIONS.hard[Math.floor(Math.random() * MOCK_QUESTIONS.hard.length)], 
      difficulty: 'hard' 
    },
    { 
      id: 6, 
      text: MOCK_QUESTIONS.hard[Math.floor(Math.random() * MOCK_QUESTIONS.hard.length)], 
      difficulty: 'hard' 
    },
  ]
  
  return questions
}

export const scoreAnswer = async (question, answer) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  // Mock scoring logic
  const answerLength = answer.trim().length
  const baseScore = Math.min(answerLength / 50, 1) // Basic length-based scoring
  const difficultyMultiplier = question.difficulty === 'easy' ? 1 : question.difficulty === 'medium' ? 1.5 : 2
  
  return Math.round(baseScore * difficultyMultiplier * 10)
}

export const generateSummary = async (questions, answers, totalScore) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const percentage = (totalScore / 60) * 100 // Max possible score is 60
  
  let performance = 'Poor'
  if (percentage >= 80) performance = 'Excellent'
  else if (percentage >= 60) performance = 'Good'
  else if (percentage >= 40) performance = 'Average'
  
  return `Performance: ${performance} (${Math.round(percentage)}%). The candidate demonstrated ${performance.toLowerCase()} understanding of full-stack development concepts. ${answers.filter(a => a.answer.trim().length > 100).length} out of 6 answers were detailed and comprehensive.`
}