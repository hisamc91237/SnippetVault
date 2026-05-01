import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addSnippet, updateSnippet, toggleModal } from '../../redux/slices/snippetSlice';
import { LANGUAGES } from '../../utils/constants';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-markdown';
import 'prismjs/themes/prism-tomorrow.css';

const SnippetFormModal = () => {
  const dispatch = useDispatch();
  const { isModalOpen, editingSnippet } = useSelector(state => state.snippet);

  const [formData, setFormData] = useState({
    title: '',
    language: 'javascript',
    code: '',
    tags: ''
  });

  useEffect(() => {
    if (editingSnippet) {
      setFormData({
        title: editingSnippet.title,
        language: editingSnippet.language,
        code: editingSnippet.code,
        tags: editingSnippet.tags.join(', ')
      });
    } else {
      setFormData({ title: '', language: 'javascript', code: '', tags: '' });
    }
  }, [editingSnippet, isModalOpen]);

  if (!isModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.code) {
      toast.error('Title and code are required');
      return;
    }

    const tagsArray = formData.tags
      .split(',')
      .map(t => t.trim())
      .filter(t => t !== '');

    const snippetPayload = {
      id: editingSnippet ? editingSnippet.id : uuidv4(),
      title: formData.title,
      language: formData.language,
      code: formData.code,
      tags: tagsArray,
      createdAt: editingSnippet ? editingSnippet.createdAt : new Date().toISOString()
    };

    if (editingSnippet) {
      dispatch(updateSnippet(snippetPayload));
      toast.success('Snippet updated');
    } else {
      dispatch(addSnippet(snippetPayload));
      toast.success('Snippet created');
    }

    dispatch(toggleModal(false));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-slate-950 border border-slate-800 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <h2 className="text-lg font-semibold text-slate-100">
            {editingSnippet ? 'Edit Snippet' : 'Add New Snippet'}
          </h2>
          <button 
            onClick={() => dispatch(toggleModal(false))}
            className="text-slate-400 hover:text-slate-200 transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <form id="snippet-form" onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="Title"
                placeholder="e.g. React Debounce Hook"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-sm font-medium text-slate-300">Language</label>
                <select
                  className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-lg block w-full p-2.5 outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  value={formData.language}
                  onChange={(e) => setFormData({...formData, language: e.target.value})}
                >
                  {LANGUAGES.map(lang => (
                    <option key={lang.value} value={lang.value}>{lang.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-sm font-medium text-slate-300">Code</label>
              <div className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all min-h-[200px]">
                {/* Handle CJS interop for Editor */}
                {React.createElement(Editor.default || Editor, {
                  value: formData.code,
                  onValueChange: code => setFormData({...formData, code}),
                  highlight: code => {
                    const lang = formData.language || 'javascript';
                    const grammar = Prism.languages[lang] || Prism.languages.javascript;
                    return Prism.highlight(code, grammar, lang);
                  },
                  padding: 12,
                  style: {
                    fontFamily: '"Fira Code", "JetBrains Mono", monospace',
                    fontSize: 14,
                    minHeight: '200px',
                    color: '#e2e8f0',
                  },
                  className: "editor-container"
                })}
              </div>
            </div>

            <Input
              label="Tags (comma separated)"
              placeholder="e.g. react, hooks, utility"
              value={formData.tags}
              onChange={(e) => setFormData({...formData, tags: e.target.value})}
            />
          </form>
        </div>

        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/50 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => dispatch(toggleModal(false))}>
            Cancel
          </Button>
          <Button type="submit" form="snippet-form">
            {editingSnippet ? 'Save Changes' : 'Create Snippet'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SnippetFormModal;
