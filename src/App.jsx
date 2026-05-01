import React from 'react';
import MainLayout from './components/layout/MainLayout';
import SnippetList from './components/snippets/SnippetList';
import SnippetFormModal from './components/snippets/SnippetFormModal';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <>
      <MainLayout>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-100">Your Snippets</h2>
          <p className="text-slate-400 mt-1">Manage and organize your reusable code.</p>
        </div>
        <SnippetList />
      </MainLayout>
      <SnippetFormModal />
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1e293b',
            color: '#f1f5f9',
            border: '1px solid #334155',
          },
        }}
      />
    </>
  );
}

export default App;
