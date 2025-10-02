import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentCandidate: null,
  currentQuestion: 0,
  questions: [],
  answers: [],
  timeRemaining: 0,
  isActive: false,
  isPaused: false,
  score: 0,
  summary: '',
  stage: 'upload', // upload, info, interview, completed
}

const interviewSlice = createSlice({
  name: 'interview',
  initialState,
  reducers: {
    setCandidate: (state, action) => {
      state.currentCandidate = action.payload
    },
    setStage: (state, action) => {
      state.stage = action.payload
    },
    setQuestions: (state, action) => {
      state.questions = action.payload
    },
    nextQuestion: (state) => {
      if (state.currentQuestion < state.questions.length - 1) {
        state.currentQuestion += 1
        const difficulty = state.questions[state.currentQuestion].difficulty
        state.timeRemaining = difficulty === 'easy' ? 20 : difficulty === 'medium' ? 60 : 120
      }
    },
    addAnswer: (state, action) => {
      state.answers.push(action.payload)
    },
    setTimeRemaining: (state, action) => {
      state.timeRemaining = action.payload
    },
    setIsActive: (state, action) => {
      state.isActive = action.payload
    },
    setPaused: (state, action) => {
      state.isPaused = action.payload
    },
    setScore: (state, action) => {
      state.score = action.payload
    },
    setSummary: (state, action) => {
      state.summary = action.payload
    },
    resetInterview: (state) => {
      return { ...initialState }
    },
    startInterview: (state) => {
      state.stage = 'interview'
      state.isActive = true
      state.currentQuestion = 0
      const difficulty = state.questions[0].difficulty
      state.timeRemaining = difficulty === 'easy' ? 20 : difficulty === 'medium' ? 60 : 120
    }
  },
})

export const {
  setCandidate,
  setStage,
  setQuestions,
  nextQuestion,
  addAnswer,
  setTimeRemaining,
  setIsActive,
  setPaused,
  setScore,
  setSummary,
  resetInterview,
  startInterview
} = interviewSlice.actions

export default interviewSlice.reducer