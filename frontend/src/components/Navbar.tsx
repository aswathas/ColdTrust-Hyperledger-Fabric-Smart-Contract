import React from 'react';
import { MSPRole } from '../types';
import { ShieldCheck, Server, UserCheck, Layers, AlertCircle } from 'lucide-react';

interface NavbarProps {
  activeMsp: MSPRole;
  onSelectMsp: (msp: MSPRole) => void;
  channelName: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeMsp, onSelectMsp, channelName }) => {
  const mspOptions: { role: MSPRole; label: string; desc: string; color: string }[] = [
    { role: 'ManufacturerMSP', label: 'Manufacturer', desc: 'Create batches & dispatch', color: 'border-blue-500 text-blue-400 bg-blue-950/30' },
    { role: 'TransportMSP', label: 'Transport / Carrier', desc: 'Accept custody & log telemetry', color: 'border-amber-500 text-amber-400 bg-amber-950/30' },
    { role: 'RetailerMSP', label: 'Retailer / Hospital', desc: 'Confirm delivery receipt', color: 'border-emerald-500 text-emerald-400 bg-emerald-950/30' },
    { role: 'RegulatorMSP', label: 'Regulator / Auditor', desc: 'Complete audit & oversight', color: 'border-purple-500 text-purple-400 bg-purple-950/30' },
  ];

  return (
    <header className="bg-slate-900/90 backdrop-blur border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Academic Metadata */}
          <div className="flex items-center space-x-3">
            <div className="h-11 w-11 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 border border-cyan-400/30">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-black tracking-tight text-white">ColdTrust</span>
                <span className="text-xs px-2 py-0.5 rounded-full font-mono bg-cyan-950/80 text-cyan-400 border border-cyan-800/60">
                  Fabric 2.5.x
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full font-mono bg-slate-800 text-slate-300 border border-slate-700">
                  Channel: {channelName}
                </span>
              </div>
              <div className="text-xs text-slate-400 flex items-center space-x-2 mt-0.5">
                <span>Student: <strong className="text-slate-200">Ramkumar Akula</strong> (RA2311050010086)</span>
                <span>•</span>
                <span className="text-cyan-400">Smart Contract & Applications (2026-27)</span>
              </div>
            </div>
          </div>

          {/* MSP Role Selector */}
          <div className="flex items-center space-x-3">
            <div className="text-right hidden md:block">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center justify-end space-x-1">
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Active Consortium Role</span>
              </div>
              <div className="text-xs text-slate-500">Select identity to execute role-gated smart contracts</div>
            </div>

            <div className="flex bg-slate-950/80 p-1.5 rounded-xl border border-slate-800 shadow-inner">
              {mspOptions.map((option) => {
                const isActive = activeMsp === option.role;
                return (
                  <button
                    key={option.role}
                    onClick={() => onSelectMsp(option.role)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center space-x-1.5 ${
                      isActive
                        ? `shadow-sm ${option.color} border`
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-current' : 'bg-slate-600'}`} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};
