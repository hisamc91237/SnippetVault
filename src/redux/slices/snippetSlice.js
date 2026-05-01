import { createSlice } from '@reduxjs/toolkit';

const dummySnippets = [
  {
    id: "1",
    title: "React Debounce Hook",
    code: "import { useState, useEffect } from 'react';\n\nexport function useDebounce(value, delay) {\n  const [debouncedValue, setDebouncedValue] = useState(value);\n\n  useEffect(() => {\n    const handler = setTimeout(() => {\n      setDebouncedValue(value);\n    }, delay);\n\n    return () => {\n      clearTimeout(handler);\n    };\n  }, [value, delay]);\n\n  return debouncedValue;\n}",
    language: "jsx",
    tags: ["react", "hooks", "performance"],
    createdAt: new Date().toISOString()
  },
  {
    id: "2",
    title: "Center Element CSS",
    code: ".container {\n  display: grid;\n  place-items: center;\n  height: 100vh;\n}",
    language: "css",
    tags: ["css", "layout"],
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

const initialState = {
  snippets: dummySnippets,
  searchQuery: "",
  activeTag: "All",
  isModalOpen: false,
  editingSnippet: null
};

const snippetSlice = createSlice({
  name: 'snippet',
  initialState,
  reducers: {
    addSnippet: (state, action) => {
      state.snippets.unshift(action.payload);
    },
    deleteSnippet: (state, action) => {
      state.snippets = state.snippets.filter(s => s.id !== action.payload);
    },
    updateSnippet: (state, action) => {
      const index = state.snippets.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.snippets[index] = action.payload;
      }
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setActiveTag: (state, action) => {
      state.activeTag = action.payload;
    },
    toggleModal: (state, action) => {
      state.isModalOpen = action.payload !== undefined ? action.payload : !state.isModalOpen;
      if (!state.isModalOpen) {
         state.editingSnippet = null;
      }
    },
    setEditingSnippet: (state, action) => {
      state.editingSnippet = action.payload;
    }
  }
});

export const {
  addSnippet,
  deleteSnippet,
  updateSnippet,
  setSearchQuery,
  setActiveTag,
  toggleModal,
  setEditingSnippet
} = snippetSlice.actions;

export default snippetSlice.reducer;
