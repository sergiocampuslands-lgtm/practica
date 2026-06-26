import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  biometricEnabled: false,
  encryptionKey: null,
  preferences: {
    theme: 'auto',
    notifications: true,
    reminderTime: '20:00',
    language: 'en',
  },
  onboardingCompleted: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setAuthenticated: (state, action) => {
      state.isAuthenticated = action.payload;
    },
    setBiometricEnabled: (state, action) => {
      state.biometricEnabled = action.payload;
    },
    setEncryptionKey: (state, action) => {
      state.encryptionKey = action.payload;
    },
    setPreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
    setOnboardingCompleted: (state, action) => {
      state.onboardingCompleted = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.encryptionKey = null;
    },
  },
});

export const {
  setAuthenticated,
  setBiometricEnabled,
  setEncryptionKey,
  setPreferences,
  setOnboardingCompleted,
  logout,
} = userSlice.actions;

export default userSlice.reducer;
