import React from 'react';
import { Code, Plus, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setActiveTag, toggleModal } from '../../redux/slices/snippetSlice';
import Button from '../ui/Button';
import Tag from '../ui/Tag';

const Sidebar = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const dispatch = useDispatch();
  const { snippets, activeTag } = useSelector(state => state.snippet);

  // Extract unique tags
  const tags = Array.from(new Set(snippets.flatMap(s => s.tags))).sort();

  const handleTagClick = (tag) => {
    dispatch(setActiveTag(tag));
    if (setIsMobileMenuOpen) setIsMobileMenuOpen(false); // Close menu on mobile after selection
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      <aside className={`w-64 fixed h-screen flex flex-col bg-slate-950 border-r border-slate-800 z-40 transition-transform duration-300 ease-in-out md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3 text-indigo-400">
              <Code className="w-8 h-8" />
              <h1 className="text-xl font-bold tracking-tight text-slate-100">SnippetVault</h1>
            </div>
            {setIsMobileMenuOpen && (
              <button 
                className="md:hidden text-slate-400 hover:text-slate-200 p-1"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>
          
          <Button 
            className="w-full" 
            icon={Plus} 
            onClick={() => {
              dispatch(toggleModal(true));
              if (setIsMobileMenuOpen) setIsMobileMenuOpen(false);
            }}
          >
            Add Snippet
          </Button>
        </div>

        <div className="px-6 flex-1 overflow-y-auto pb-6">
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Tags</h2>
          <div className="flex flex-wrap gap-2">
            <Tag 
              active={activeTag === "All"} 
              onClick={() => handleTagClick("All")}
            >
              All Snippets
            </Tag>
            {tags.map(tag => (
              <Tag 
                key={tag} 
                active={activeTag === tag} 
                onClick={() => handleTagClick(tag)}
              >
                {tag}
              </Tag>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 text-center mt-auto">
          <p className="text-[10px] text-slate-500/70 font-medium tracking-wide uppercase">
            Developed by hisam
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
