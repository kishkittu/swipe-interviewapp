import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  candidates: [],
  selectedCandidate: null,
}

const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidate: (state, action) => {
      const candidate = {
        ...action.payload,
        id: Date.now(),
        timestamp: new Date().toISOString(),
      }
      state.candidates.push(candidate)
    },
    setSelectedCandidate: (state, action) => {
      state.selectedCandidate = action.payload
    },
    updateCandidate: (state, action) => {
      const index = state.candidates.findIndex(c => c.id === action.payload.id)
      if (index !== -1) {
        state.candidates[index] = { ...state.candidates[index], ...action.payload }
      }
    },
    deleteCandidate: (state, action) => {
      state.candidates = state.candidates.filter(c => c.id !== action.payload)
    },
  },
})

export const { addCandidate, setSelectedCandidate, updateCandidate, deleteCandidate } = candidatesSlice.actions
export default candidatesSlice.reducer