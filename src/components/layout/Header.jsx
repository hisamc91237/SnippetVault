import React from 'react';
import { Search, Menu } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../../redux/slices/snippetSlice';

const Header = ({ onMenuClick }) => {
  const dispatch = useDispatch();
  const { searchQuery } = useSelector(state => state.snippet);

  return (
    <header className="sticky top-0 z-10 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-4 px-4 md:px-8">
      <div className="max-w-3xl mx-auto flex gap-3 items-center">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 text-slate-400 hover:text-slate-200 bg-slate-900 rounded-lg border border-slate-800 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-500" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-lg leading-5 bg-slate-900 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors sm:text-sm"
            placeholder="Search snippets..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
