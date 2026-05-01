import React from 'react';
import { Copy, Edit2, Trash2 } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useDispatch } from 'react-redux';
import { deleteSnippet, setEditingSnippet, toggleModal } from '../../redux/slices/snippetSlice';
import toast from 'react-hot-toast';
import Tag from '../ui/Tag';

const SnippetCard = ({ snippet }) => {
  const dispatch = useDispatch();

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code);
    toast.success('Copied to clipboard!');
  };

  const handleEdit = () => {
    dispatch(setEditingSnippet(snippet));
    dispatch(toggleModal(true));
  };

  const handleDelete = () => {
    dispatch(deleteSnippet(snippet.id));
    toast.success('Snippet deleted');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col transition-all hover:border-slate-700 hover:shadow-lg hover:shadow-indigo-500/10">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
        <h3 className="font-medium text-slate-200 truncate pr-4">{snippet.title}</h3>
        <span className="text-xs font-medium px-2 py-1 rounded-md bg-slate-800 text-slate-400 border border-slate-700/50 uppercase tracking-wider">
          {snippet.language}
        </span>
      </div>
      
      <div className="relative group flex-1">
        <div className="max-h-48 overflow-hidden relative">
          <SyntaxHighlighter 
            language={snippet.language.toLowerCase()} 
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              padding: '1rem',
              background: 'transparent',
              fontSize: '0.875rem',
            }}
          >
            {snippet.code}
          </SyntaxHighlighter>
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none" />
        </div>
      </div>

      <div className="p-4 border-t border-slate-800 flex items-center justify-between">
        <div className="flex flex-wrap gap-2 flex-1 pr-4 truncate">
          {snippet.tags.map(tag => (
            <Tag key={tag} className="!py-0.5 !text-[10px]">{tag}</Tag>
          ))}
        </div>
        
        <div className="flex items-center gap-1 shrink-0">
          <button onClick={handleCopy} className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors" title="Copy">
            <Copy className="w-4 h-4" />
          </button>
          <button onClick={handleEdit} className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors" title="Edit">
            <Edit2 className="w-4 h-4" />
          </button>
          <button onClick={handleDelete} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors" title="Delete">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SnippetCard;
