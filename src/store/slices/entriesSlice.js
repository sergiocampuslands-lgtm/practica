import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  entries: [],
  loading: false,
  error: null,
  lastSync: null,
};

const entriesSlice = createSlice({
  name: 'entries',
  initialState,
  reducers: {
    addEntry: (state, action) => {
      state.entries.unshift(action.payload);
    },
    updateEntry: (state, action) => {
      const index = state.entries.findIndex(
        (entry) => entry.id === action.payload.id
      );
      if (index !== -1) {
        state.entries[index] = { ...state.entries[index], ...action.payload };
      }
    },
    deleteEntry: (state, action) => {
      state.entries = state.entries.filter(
        (entry) => entry.id !== action.payload
      );
    },
    setEntries: (state, action) => {
      state.entries = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setLastSync: (state, action) => {
      state.lastSync = action.payload;
    },
  },
});

export const {
  addEntry,
  updateEntry,
  deleteEntry,
  setEntries,
  setLoading,
  setError,
  setLastSync,
} = entriesSlice.actions;

export default entriesSlice.reducer;
