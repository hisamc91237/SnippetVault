import React from 'react';

const Tag = ({ children, active, onClick, className = '' }) => {
  const baseStyle = `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors border ${onClick ? 'cursor-pointer' : 'cursor-default'}`;
  const activeStyle = active 
    ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500/30" 
    : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-slate-200";

  return (
    <span 
      onClick={onClick}
      className={`${baseStyle} ${activeStyle} ${className}`}
    >
      {children}
    </span>
  );
};

export default Tag;
