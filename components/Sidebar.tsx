
import React, { useState, useEffect } from 'react';
import { APP_CONFIG } from '../constants';
import { LogoIcon, ImageStudioIcon, VideoLabIcon, DStudioIcon, MarketingIcon, BrandingIcon, CloseIcon } from './icons/Icons';

interface SidebarProps {
  onToolSelect: (toolId: string, toolLabel: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onHomeClick: () => void;
}

const sections = [
  { id: 'image_studio', icon: <ImageStudioIcon /> },
  { id: 'video_lab', icon: <VideoLabIcon /> },
  { id: 'studio_3d', icon: <DStudioIcon /> },
  { id: 'marketing_tools', icon: <MarketingIcon /> },
  { id: 'branding_studio', icon: <BrandingIcon /> },
];

interface SectionProps {
  id: string;
  icon: React.ReactNode;
  onToolSelect: (toolId: string, toolLabel: string) => void;
  searchQuery: string;
}

const Section: React.FC<SectionProps> = ({ id, icon, onToolSelect, searchQuery }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const sectionData = APP_CONFIG.sections[id as keyof typeof APP_CONFIG.sections];

  const query = searchQuery.toLowerCase();
  const label = sectionData.label.toLowerCase();
  const isSectionMatch = label.includes(query);
  const matchingTools = sectionData.tools.filter(tool => tool.label.toLowerCase().includes(query));
  const hasMatches = isSectionMatch || matchingTools.length > 0;
  
  // Determine which tools to display based on search
  const toolsToShow = query 
    ? (isSectionMatch ? sectionData.tools : matchingTools)
    : sectionData.tools;

  useEffect(() => {
    if (query) {
      if (hasMatches) {
        setIsExpanded(true);
      }
    } else {
      setIsExpanded(false);
    }
  }, [query, hasMatches]);

  if (query && !hasMatches) return null;

  return (
    <div className="mb-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-full flex items-center justify-between p-3 rounded-lg text-lg hover:bg-gray-700 transition-colors duration-200 ${isExpanded ? 'bg-gray-700/50' : ''}`}
      >
        <div className="flex items-center gap-3">
          {icon}
          <span>{sectionData.label.split('(')[0].trim()}</span>
        </div>
        <svg
          className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
      {isExpanded && (
        <div className="pt-2 pr-4 pl-8 space-y-2">
          {toolsToShow.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onToolSelect(tool.id, tool.label)}
              className="block w-full text-right py-2 px-3 rounded-md text-gray-300 hover:bg-gray-600 hover:text-white transition-colors duration-200 text-sm"
            >
              {tool.label}
            </button>
          ))}
          {toolsToShow.length === 0 && isSectionMatch && (
              <p className="text-gray-500 text-xs px-3 py-1">لا توجد أدوات مطابقة تماماً، ولكن القسم مطابق.</p>
          )}
        </div>
      )}
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ onToolSelect, isOpen, setIsOpen, onHomeClick }) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      <div className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)}></div>
      <aside className={`absolute md:relative flex flex-col w-80 h-full bg-gray-800 text-white p-4 transition-transform duration-300 ease-in-out z-40 ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0 shadow-xl`}>
        <div className="flex items-center justify-between p-3 mb-2">
          <button onClick={onHomeClick} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
             <LogoIcon />
            <h1 className="text-2xl font-bold">AI Studio</h1>
          </button>
          <button onClick={() => setIsOpen(false)} className="md:hidden text-gray-400 hover:text-white">
            <CloseIcon />
          </button>
        </div>
        
        <div className="px-3 mb-4">
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="بحث عن أداة..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-gray-700/50 border border-gray-600 text-white rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-400"
                />
                 <div className="absolute left-3 top-2.5 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                 </div>
                 {searchQuery && (
                   <button 
                     onClick={() => setSearchQuery('')}
                     className="absolute left-8 top-2.5 text-gray-400 hover:text-white"
                   >
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                   </button>
                 )}
            </div>
        </div>

        <nav className="flex-1 overflow-y-auto">
          {sections.map(({ id, icon }) => (
            <Section 
              key={id} 
              id={id} 
              icon={icon} 
              onToolSelect={onToolSelect} 
              searchQuery={searchQuery}
            />
          ))}
          {/* Fallback for no results */}
        </nav>
        <div className="text-center text-xs text-gray-500 p-4 border-t border-gray-700 mt-4">
          <p className="mb-1">✨ أدوات مجانية يوميًا</p>
          <p>✨ أدوات VIP بسعر رمزي</p>
        </div>
      </aside>
    </>
  );
};
