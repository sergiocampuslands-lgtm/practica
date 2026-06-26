import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentMood: null,
  moodHistory: [],
  patterns: [],
  weeklyStats: null,
  monthlyStats: null,
  loading: false,
};

const moodSlice = createSlice({
  name: 'mood',
  initialState,
  reducers: {
    setCurrentMood: (state, action) => {
      state.currentMood = action.payload;
    },
    addMoodEntry: (state, action) => {
      state.moodHistory.push(action.payload);
    },
    setMoodHistory: (state, action) => {
      state.moodHistory = action.payload;
    },
    setPatterns: (state, action) => {
      state.patterns = action.payload;
    },
    setWeeklyStats: (state, action) => {
      state.weeklyStats = action.payload;
    },
    setMonthlyStats: (state, action) => {
      state.monthlyStats = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setCurrentMood,
  addMoodEntry,
  setMoodHistory,
  setPatterns,
  setWeeklyStats,
  setMonthlyStats,
  setLoading,
} = moodSlice.actions;

export default moodSlice.reducer;
