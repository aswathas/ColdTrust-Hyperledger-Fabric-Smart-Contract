import React from 'react';
import { Layers, Server, Database, ShieldCheck, Cpu, Code2, ArrowRight } from 'lucide-react';

export const AppleArchitectureSection: React.FC = () => {
  return (
    <section id="consortium" className="py-24 px-4 sm:px-6 bg-[#000000] text-white border-t border-white/[0.08]">
      <div className="max-w-[1068px] mx-auto">
        
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <span className="text-[#0071e3] text-[14px] font-semibold uppercase tracking-wider block mb-2">
            Consortium Infrastructure
          </span>
          <h2 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-white">
            Four independent organizations. <br />
            One single source of truth.
          </h2>
          <p className="text-[17px] text-[#86868b] leading-[1.47] mt-3">
            Federated on channel <code className="text-cyan-400 font-mono">coldchain-channel</code> with Raft ordering and CouchDB state databases.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="apple-glass rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-950/80 border border-blue-800/60 text-blue-400 flex items-center justify-center mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h4 className="text-[17px] font-semibold text-white mb-1">ManufacturerMSP</h4>
              <p className="text-[13px] text-[#86868b] leading-[1.4]">
                Mints batch assets, defines required thermal boundaries, and sets delivery destination.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/[0.08] text-[11px] font-mono text-blue-300">
              peer0.manufacturer:7051
            </div>
          </div>

          <div className="apple-glass rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-800/60 text-amber-400 flex items-center justify-center mb-4">
                <Server className="w-5 h-5" />
              </div>
              <h4 className="text-[17px] font-semibold text-white mb-1">TransportMSP</h4>
              <p className="text-[13px] text-[#86868b] leading-[1.4]">
                Accepts custody of shipments and submits continuous IoT environmental telemetry logs.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/[0.08] text-[11px] font-mono text-amber-300">
              peer0.transport:8051
            </div>
          </div>

          <div className="apple-glass rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 flex items-center justify-center mb-4">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="text-[17px] font-semibold text-white mb-1">RetailerMSP</h4>
              <p className="text-[13px] text-[#86868b] leading-[1.4]">
                Confirms physical receipt at destination hospital/depot and inspects tamper-evident state.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/[0.08] text-[11px] font-mono text-emerald-300">
              peer0.retailer:9051
            </div>
          </div>

          <div className="apple-glass rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-800/60 text-purple-400 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-[17px] font-semibold text-white mb-1">RegulatorMSP</h4>
              <p className="text-[13px] text-[#86868b] leading-[1.4]">
                Performs non-repudiable auditing and health compliance verification across all channel assets.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/[0.08] text-[11px] font-mono text-purple-300">
              peer0.regulator:10051
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
