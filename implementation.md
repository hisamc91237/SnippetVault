1. Project Overview
   Name: SnippetVault
   Description: A modern, dark-themed web application for developers to store, manage, and easily copy reusable code snippets.
   Core Goal: Demonstrate mastery of React, Redux Toolkit, Tailwind CSS, and DOM APIs (Clipboard) by building a highly interactive, state-driven utility tool.

2. Tech Stack & Dependencies
   Please ensure the project is initialized with Vite (React + JavaScript) and install the following dependencies:

Core: react, react-dom
State Management: @reduxjs/toolkit, react-redux
Styling: tailwindcss (configured with PostCSS/Autoprefixer)
Icons: lucide-react
Notifications: react-hot-toast
Syntax Highlighting: react-syntax-highlighter
ID Generation: uuid

3. Folder Structure
   Generate the application using the following structure:

text

Copy code
src/
├── components/
│ ├── layout/
│ │ ├── Sidebar.jsx
│ │ ├── Header.jsx
│ │ └── MainLayout.jsx
│ ├── snippets/
│ │ ├── SnippetCard.jsx
│ │ ├── SnippetList.jsx
│ │ └── SnippetFormModal.jsx
│ └── ui/
│ ├── Button.jsx
│ ├── Input.jsx
│ └── Tag.jsx
├── redux/
│ ├── store.js
│ └── slices/
│ └── snippetSlice.js
├── utils/
│ ├── constants.js (Language list, color themes)
│ └── localStorage.js
├── App.jsx
├── index.css
└── main.jsx

4. Redux State Architecture (Redux Toolkit)
   Snippet Data Model
   Each snippet should follow this object shape:

javascript
Run Code

Copy code
{
id: "uuid-v4-string",
title: "React Debounce Hook",
code: "const useDebounce = ...",
language: "javascript",
tags: ["react", "hooks", "performance"],
createdAt: "2024-10-24T10:00:00Z"
}

snippetSlice.js
Initial State:

javascript
Run Code

Copy code
const initialState = {
snippets: [], // Load from localStorage initially
searchQuery: "",
activeTag: "All",
isModalOpen: false,
editingSnippet: null // null if creating new, snippet object if editing
};

Reducers:

addSnippet(state, action): Push new snippet to array.
deleteSnippet(state, action): Remove snippet by ID.
updateSnippet(state, action): Find by ID and replace.
setSearchQuery(state, action): Update search text.
setActiveTag(state, action): Update selected filter tag.
toggleModal(state, action): Open/close the form modal.
setEditingSnippet(state, action): Set snippet to be edited.

Middleware/Persistence:

Subscribe to store changes in store.js to save the snippets array to localStorage every time it updates.

5. UI & Component Specifications
   Global Styling (Tailwind)
   Theme: Dark mode default.
   Background: bg-slate-950
   Text: text-slate-200
   Accents: Primary brand color is Indigo (indigo-500 to indigo-400).
   Cards: bg-slate-900, border border-slate-800, rounded-xl.

1. MainLayout.jsx
   A Flexbox or CSS Grid layout.
   Left side: Fixed Sidebar (250px wide).
   Right side: Scrollable main content area featuring Header and SnippetList.

1. Sidebar.jsx
   App Logo/Title: "SnippetVault" with a Code icon from lucide-react.
   "Add Snippet" Primary Button (Triggers modal).
   Tags Filter List: Iterate through all snippets in Redux, extract unique tags, and display them as a clickable list. Include an "All Snippets" option. Clicking a tag dispatches setActiveTag.

1. Header.jsx
   Search Bar: Input field with a magnifying glass icon. Dispatches setSearchQuery onChange.

1. SnippetList.jsx
   Uses useSelector to get snippets, searchQuery, and activeTag.
   Applies derived state logic: filter snippets based on activeTag AND searchQuery.
   Renders a CSS Grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3) of SnippetCard components.
   Empty state: If no snippets exist, show an empty state graphic/text.

1. SnippetCard.jsx
   Header: Shows title and a badge for the language.
   Body: Uses react-syntax-highlighter to display the code. Cap the height to max-h-48 with overflow-hidden to keep cards uniform.
   Footer:
   Left side: Render tags as small pills.
   Right side: Icon buttons for "Copy", "Edit", and "Delete".
   Copy Logic: Use navigator.clipboard.writeText(code) and trigger a success toast via react-hot-toast.

1. SnippetFormModal.jsx (Create / Edit)
   A centered modal with a dark overlay (bg-black/50 backdrop-blur-sm).
   Fields:
   Title (Text Input)
   Language (Select Dropdown: JS, Python, HTML, CSS, React, etc.)
   Code (Textarea, font-mono)
   Tags (Text input, user enters comma-separated values like "react, ui, fast")
   Actions: Cancel, Save.
   Dispatch addSnippet or updateSnippet based on whether editingSnippet is populated in Redux.

1. Development Steps for AI Agent
   Step 1: Initialize Vite project, configure Tailwind CSS, and install all listed dependencies.
   Step 2: Setup Redux Toolkit (store.js and snippetSlice.js). Implement localStorage synchronization to persist snippets.
   Step 3: Build structural layout components (MainLayout, Sidebar, Header).
   Step 4: Build the SnippetCard using react-syntax-highlighter and implement the copy-to-clipboard functionality with toast notifications.
   Step 5: Build the SnippetFormModal to handle creating and editing snippets (parsing comma-separated tags into an array).
   Step 6: Implement filtering and search logic in SnippetList so the UI updates instantly when typing or clicking a tag in the sidebar.
   Step 7: Polish the UI with Tailwind transitions, hover states, and scrollbar styling. Add dummy data to the initial state for immediate visual feedback.
