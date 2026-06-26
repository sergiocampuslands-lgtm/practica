import { configureStore } from '@reduxjs/toolkit';
import entriesReducer from './slices/entriesSlice';
import moodReducer from './slices/moodSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    entries: entriesReducer,
    mood: moodReducer,
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for secure data
        ignoredActions: ['user/setEncryptionKey'],
        // Ignore these field paths in state
        ignoredPaths: ['user.encryptionKey'],
      },
    }),
});

export default store;
