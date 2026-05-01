import { configureStore } from '@reduxjs/toolkit';
import snippetReducer from './slices/snippetSlice';
import { loadState, saveState } from '../utils/localStorage';

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    snippet: snippetReducer,
  },
  preloadedState: preloadedState ? { 
    snippet: { 
      ...preloadedState, 
      searchQuery: "", 
      activeTag: "All", 
      isModalOpen: false, 
      editingSnippet: null 
    } 
  } : undefined,
});

store.subscribe(() => {
  saveState({
    snippets: store.getState().snippet.snippets
  });
});
