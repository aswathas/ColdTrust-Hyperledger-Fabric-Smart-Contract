import React, { useState } from 'react';
import { ShieldCheck, Thermometer, AlertTriangle, Layers, Cpu, CheckCircle2, Lock, ArrowRight, Zap, RefreshCw } from 'lucide-react';

export const AppleBentoGrid: React.FC = () => {
  const [sliderTemp, setSliderTemp] = useState<number>(3.2);
  const minThreshold = 2.0;
  const maxThreshold = 4.0;
  const isBreached = sliderTemp > maxThreshold || sliderTemp < minThreshold;

  return (
    <section id="smart-contract-bento" className="py-24 px-4 sm:px-6 bg-[#000000] text-white">
      <div className="max-w-[1068px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-[720px] mx-auto mb-16">
          <span className="text-[#0071e3] text-[14px] font-semibold uppercase tracking-wider block mb-2">
            Deterministic Blockchain Architecture
          </span>
          <h2 className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-[1.1] text-white">
            Engineered for zero ambiguity.
          </h2>
          <p className="text-[17px] text-[#86868b] leading-[1.47] mt-3">
            Every temperature reading, custody transition, and batch status is verified by distributed peers running permissioned Go chaincode on Hyperledger Fabric.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Card 1: Interactive Live Thermal Gauge & Autonomous Breach Trigger (2-cols wide) */}
          <div className="md:col-span-2 apple-glass rounded-[24px] p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex items-center space-x-2 text-[#2997ff] text-[13px] font-semibold mb-3">
                <Thermometer className="w-4 h-4" />
                <span>Autonomous Smart Contract Engine</span>
              </div>
              <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-tight text-white mb-2">
                Live Threshold Simulator
              </h3>
              <p className="text-[15px] text-[#86868b] leading-[1.4] max-w-[480px]">
                Drag the telemetry slider to test how the smart contract reacts when incoming IoT readings violate the allowed thermal bounds [2.0°C – 4.0°C].
              </p>
            </div>

            {/* Interactive Slider Widget */}
            <div className="mt-8 p-6 rounded-2xl bg-black/60 border border-white/[0.08] relative z-10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[13px] text-neutral-400 font-medium">IoT Sensor Input:</span>
                <span className={`text-[20px] font-mono font-bold ${isBreached ? 'text-rose-400 animate-pulse' : 'text-[#2997ff]'}`}>
                  {sliderTemp.toFixed(1)}°C
                </span>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="0.5"
                max="7.0"
                step="0.1"
                value={sliderTemp}
                onChange={(e) => setSliderTemp(parseFloat(e.target.value))}
                className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-[#0071e3]"
              />

              <div className="flex justify-between text-[11px] text-neutral-500 mt-2 font-mono">
                <span>0.5°C</span>
                <span className="text-[#38bdf8]">Min: 2.0°C</span>
                <span className="text-rose-400">Max: 4.0°C</span>
                <span>7.0°C</span>
              </div>

              {/* Result State Badge */}
              <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                <div className="text-[13px]">
                  <span className="text-neutral-400">Ledger Asset State: </span>
                  <span className={`font-bold font-mono px-2.5 py-0.5 rounded-full text-[12px] ${
                    isBreached
                      ? 'bg-rose-950/80 text-rose-400 border border-rose-800'
                      : 'bg-emerald-950/80 text-emerald-400 border border-emerald-800'
                  }`}>
                    {isBreached ? 'COMPROMISED (LOCKED)' : 'IN_TRANSIT (COMPLIANT)'}
                  </span>
                </div>
                <button
                  onClick={() => setSliderTemp(sliderTemp > 4.0 ? 3.1 : 5.2)}
                  className="text-[12px] text-[#2997ff] hover:underline flex items-center space-x-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Toggle Breach (5.2°C)</span>
                </button>
              </div>
            </div>

            {/* Background subtle thermal glow */}
            <div className={`absolute -right-20 -bottom-20 w-80 h-80 rounded-full blur-3xl transition-all duration-500 pointer-events-none opacity-20 ${
              isBreached ? 'bg-rose-600' : 'bg-[#0071e3]'
            }`} />
          </div>

          {/* Card 2: 4-Org Permissioned Consortium */}
          <div className="apple-glass rounded-[24px] p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center space-x-2 text-amber-400 text-[13px] font-semibold mb-3">
                <Layers className="w-4 h-4" />
                <span>Consortium Governance</span>
              </div>
              <h3 className="text-[22px] font-semibold tracking-tight text-white mb-2">
                4 Permissioned MSPs
              </h3>
              <p className="text-[14px] text-[#86868b] leading-[1.4]">
                Strict X.509 PKI identity segregation. Only authorized organizations can trigger lifecycle transitions.
              </p>
            </div>

            <div className="mt-6 space-y-2 text-[12px] font-mono">
              <div className="p-2.5 rounded-xl bg-black/50 border border-white/[0.06] flex items-center justify-between text-blue-400">
                <span>ManufacturerMSP</span>
                <span className="text-[10px] text-neutral-500">Mint Assets</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/50 border border-white/[0.06] flex items-center justify-between text-amber-400">
                <span>TransportMSP</span>
                <span className="text-[10px] text-neutral-500">Log Telemetry</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/50 border border-white/[0.06] flex items-center justify-between text-emerald-400">
                <span>RetailerMSP</span>
                <span className="text-[10px] text-neutral-500">Receive Batch</span>
              </div>
              <div className="p-2.5 rounded-xl bg-black/50 border border-white/[0.06] flex items-center justify-between text-purple-400">
                <span>RegulatorMSP</span>
                <span className="text-[10px] text-neutral-500">Audit Ledger</span>
              </div>
            </div>
          </div>

          {/* Card 3: Zero Gas / Zero Tokenomics */}
          <div className="apple-glass rounded-[24px] p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center space-x-2 text-emerald-400 text-[13px] font-semibold mb-3">
                <Zap className="w-4 h-4" />
                <span>Enterprise Economy</span>
              </div>
              <h3 className="text-[22px] font-semibold tracking-tight text-white mb-2">
                Zero Gas Fees
              </h3>
              <p className="text-[14px] text-[#86868b] leading-[1.4]">
                Deterministic transaction finality without cryptocurrency, tokens, or fluctuating gas market volatility.
              </p>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-black/50 border border-white/[0.06]">
              <div className="text-[12px] text-neutral-300 font-semibold mb-1">Raft Consensus Protocol</div>
              <div className="text-[11px] text-neutral-500">
                Leader-elected crash-fault-tolerant ordering on channel <code className="text-cyan-300">coldchain-channel</code>.
              </div>
            </div>
          </div>

          {/* Card 4: Cryptographic Non-Repudiation (2-cols wide) */}
          <div className="md:col-span-2 apple-glass rounded-[24px] p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center space-x-2 text-cyan-400 text-[13px] font-semibold mb-3">
                <Lock className="w-4 h-4" />
                <span>Auditability</span>
              </div>
              <h3 className="text-[24px] font-semibold tracking-tight text-white mb-2">
                Tamper-Evident History & CouchDB World State
              </h3>
              <p className="text-[15px] text-[#86868b] leading-[1.4] max-w-[560px]">
                Every state modification commits a cryptographic block with transaction ID, committer certificate, and before/after delta.
              </p>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-black/60 border border-white/[0.08] font-mono text-[11px] text-neutral-300 space-y-1.5 overflow-x-auto">
              <div className="text-cyan-400 font-bold flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>GetHistoryForKey("SHIP-1001")</span>
              </div>
              <div className="text-neutral-400">TxId: <span className="text-white">TX-8F42A190</span> | Status: <span className="text-blue-400">CREATED</span> | Owner: ManufacturerMSP</div>
              <div className="text-neutral-400">TxId: <span className="text-white">TX-91B0C32E</span> | Status: <span className="text-amber-400">IN_TRANSIT</span> | Owner: TransportMSP</div>
              <div className="text-neutral-400">TxId: <span className="text-white">TX-F04E88DA</span> | Status: <span className="text-rose-400">COMPROMISED</span> | Breach: 5.20°C &gt; 4.00°C</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
