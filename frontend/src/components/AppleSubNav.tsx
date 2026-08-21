import React from 'react';
import { MSPRole } from '../types';
import { ShieldCheck, UserCheck, ArrowUpRight, BookOpen } from 'lucide-react';

interface AppleSubNavProps {
  currentTab: 'showcase' | 'console' | 'docs';
  onSelectTab: (tab: 'showcase' | 'console' | 'docs') => void;
  activeMsp: MSPRole;
  onSelectMsp: (msp: MSPRole) => void;
  onOpenCreateModal?: () => void;
}

export const AppleSubNav: React.FC<AppleSubNavProps> = ({
  currentTab,
  onSelectTab,
  activeMsp,
  onSelectMsp,
  onOpenCreateModal
}) => {
  const roles: { role: MSPRole; label: string; desc: string }[] = [
    { role: 'ManufacturerMSP', label: 'Manufacturer', desc: 'Mint batch' },
    { role: 'TransportMSP', label: 'Transport', desc: 'Telemetry' },
    { role: 'RetailerMSP', label: 'Retailer', desc: 'Receipt' },
    { role: 'RegulatorMSP', label: 'Regulator', desc: 'Full audit' },
  ];

  return (
    <div className="h-[52px] apple-glass-subnav sticky top-[44px] z-40 px-4 sm:px-8 flex items-center justify-between border-b border-white/[0.08]">
      <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between">
        
        {/* Sub-brand & Mode Switcher */}
        <div className="flex items-center space-x-6">
          <span className="text-[17px] font-semibold text-white tracking-tight flex items-center space-x-2">
            <span>ColdTrust</span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/50">
              Fabric 2.5
            </span>
          </span>

          <div className="hidden sm:flex bg-[#1d1d1f]/80 p-1 rounded-full border border-white/[0.08] text-[12px]">
            <button
              onClick={() => onSelectTab('showcase')}
              className={`px-3.5 py-1 rounded-full transition-all duration-200 ${
                currentTab === 'showcase'
                  ? 'bg-white text-black font-medium shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Keynote Showcase
            </button>
            <button
              onClick={() => onSelectTab('console')}
              className={`px-3.5 py-1 rounded-full transition-all duration-200 ${
                currentTab === 'console'
                  ? 'bg-[#0071e3] text-white font-medium shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Operations Console
            </button>
            <button
              onClick={() => onSelectTab('docs')}
              className={`px-3.5 py-1 rounded-full transition-all duration-200 ${
                currentTab === 'docs'
                  ? 'bg-cyan-600 text-white font-medium shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Documentation
            </button>
          </div>
        </div>

        {/* Right Section: Role Context Selector & Action Pill */}
        <div className="flex items-center space-x-3">
          
          {/* Role selector */}
          <div className="flex items-center space-x-1.5 bg-[#161617]/90 p-1 rounded-full border border-white/[0.08]">
            <span className="text-[11px] text-neutral-400 px-2 hidden lg:inline font-medium flex items-center space-x-1">
              <UserCheck className="w-3 h-3 text-cyan-400 inline mr-1" />
              <span>Role:</span>
            </span>
            {roles.map((r) => {
              const active = activeMsp === r.role;
              return (
                <button
                  key={r.role}
                  onClick={() => onSelectMsp(r.role)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-all duration-200 ${
                    active
                      ? 'bg-neutral-200 text-black shadow-sm font-semibold'
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50'
                  }`}
                  title={r.desc}
                >
                  {r.label}
                </button>
              );
            })}
          </div>

          {/* Primary CTA */}
          {currentTab === 'console' ? (
            <button
              onClick={onOpenCreateModal}
              className="apple-btn-primary px-4 py-1.5 text-[12px] flex items-center space-x-1 font-medium shadow-sm"
            >
              <span>+ New Batch</span>
            </button>
          ) : (
            <button
              onClick={() => onSelectTab('console')}
              className="apple-btn-primary px-4 py-1.5 text-[12px] flex items-center space-x-1 font-medium shadow-sm"
            >
              <span>Open Console</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}

        </div>

      </div>
    </div>
  );
};
