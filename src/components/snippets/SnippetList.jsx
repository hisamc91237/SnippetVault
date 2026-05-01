import React from 'react';
import { useSelector } from 'react-redux';
import SnippetCard from './SnippetCard';
import { Inbox } from 'lucide-react';

const SnippetList = () => {
  const { snippets, searchQuery, activeTag } = useSelector(state => state.snippet);

  const filteredSnippets = snippets.filter(snippet => {
    const matchesSearch = snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          snippet.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = activeTag === 'All' || snippet.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  if (filteredSnippets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="bg-slate-900 p-6 rounded-full border border-slate-800 mb-4">
          <Inbox className="w-12 h-12 text-slate-500" />
        </div>
        <h3 className="text-xl font-medium text-slate-300 mb-2">No snippets found</h3>
        <p className="text-slate-500 max-w-sm">
          {searchQuery || activeTag !== 'All' 
            ? "Try adjusting your search or filter to find what you're looking for."
            : "Get started by adding your first code snippet to the vault."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredSnippets.map(snippet => (
        <SnippetCard key={snippet.id} snippet={snippet} />
      ))}
    </div>
  );
};

export default SnippetList;
