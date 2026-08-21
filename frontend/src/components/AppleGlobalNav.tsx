import React from 'react';
import { ShieldCheck, Github, BookOpen, GraduationCap, Cpu, Layers } from 'lucide-react';

interface AppleGlobalNavProps {
  currentTab: 'showcase' | 'console' | 'docs';
  onSelectTab: (tab: 'showcase' | 'console' | 'docs') => void;
}

export const AppleGlobalNav: React.FC<AppleGlobalNavProps> = ({ currentTab, onSelectTab }) => {
  return (
    <nav className="h-[44px] bg-[#000000] border-b border-white/[0.08] text-[#cccccc] text-[12px] font-normal tracking-[-0.12px] sticky top-0 z-50 select-none">
      <div className="max-w-[1068px] mx-auto h-full px-4 flex items-center justify-between">
        
        {/* Brand Icon & Title */}
        <div className="flex items-center space-x-2 cursor-pointer group" onClick={() => onSelectTab('showcase')}>
          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-cyan-400 to-[#0071e3] flex items-center justify-center shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-white font-medium text-[13px] tracking-tight group-hover:text-cyan-300 transition-colors">
            ColdTrust
          </span>
        </div>

        {/* Global Navigation Links */}
        <div className="hidden md:flex items-center space-x-7 text-neutral-400">
          <button 
            onClick={() => onSelectTab('showcase')}
            className={`hover:text-white transition-colors ${currentTab === 'showcase' ? 'text-white font-medium' : ''}`}
          >
            Overview
          </button>
          <button 
            onClick={() => onSelectTab('console')}
            className={`hover:text-white transition-colors ${currentTab === 'console' ? 'text-[#2997ff] font-medium' : ''}`}
          >
            Operations Console
          </button>
          <button 
            onClick={() => onSelectTab('docs')}
            className={`hover:text-white transition-colors ${currentTab === 'docs' ? 'text-white font-medium' : ''}`}
          >
            Documentation
          </button>
          <a 
            href="#smart-contract-bento" 
            onClick={() => currentTab !== 'showcase' && onSelectTab('showcase')}
            className="hover:text-white transition-colors"
          >
            Smart Contracts
          </a>
          <a 
            href="http://localhost:4000/api-docs" 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-white transition-colors flex items-center space-x-1"
          >
            <span>Swagger API</span>
          </a>
          <a 
            href="https://github.com/aswathas/ColdTrust-Hyperledger-Fabric-Smart-Contract" 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-white transition-colors flex items-center space-x-1"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>

        {/* Academic Student Badge */}
        <div className="flex items-center space-x-2 bg-neutral-900/90 border border-neutral-800 px-2.5 py-1 rounded-full text-[11px] text-neutral-300">
          <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
          <span>Ramkumar Akula <span className="text-neutral-500">•</span> <strong className="text-cyan-300 font-mono">RA2311050010086</strong></span>
        </div>

      </div>
    </nav>
  );
};
