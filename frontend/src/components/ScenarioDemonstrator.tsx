import React, { useState } from 'react';
import { shipmentApi } from '../services/api';
import { Play, Flame, CheckCircle2, RotateCcw, ShieldAlert, Sparkles } from 'lucide-react';

interface ScenarioDemonstratorProps {
  onRefresh: () => void;
  onSelectShipment: (id: string) => void;
}

export const ScenarioDemonstrator: React.FC<ScenarioDemonstratorProps> = ({ onRefresh, onSelectShipment }) => {
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState<string | null>(null);

  const runNormalScenario = async () => {
    setLoading(true);
    setLog('Executing Normal Cold-Chain Lifecycle Scenario...');
    try {
      const id = `SHIP-NORM-${Date.now().toString().slice(-4)}`;
      
      // 1. Create Shipment (ManufacturerMSP)
      setLog(`[1/4] ManufacturerMSP: Creating shipment ${id} (Temp range: 2.0°C - 4.0°C)...`);
      await shipmentApi.create({
        id,
        product: 'Measles & Rubella Vaccine',
        description: 'Demo compliant batch for verified distribution',
        quantity: 2000,
        unit: 'doses',
        recipient: 'CityGeneralHospital',
        minTemperature: 2.0,
        maxTemperature: 4.0
      });

      // 2. Accept Custody (TransportMSP)
      setLog(`[2/4] TransportMSP: Accepting custody and dispatching ${id}...`);
      await shipmentApi.accept(id, 'SwiftLogistics Express');

      // 3. Record Safe Telemetry (3.1°C)
      setLog(`[3/4] IoT Feeder: Ingesting sensor telemetry at 3.1°C (Safe range [2-4°C])...`);
      await shipmentApi.recordTelemetry(id, {
        temperature: 3.1,
        humidity: 42.5,
        location: 'Highway Route 10 - Transit Hub'
      });

      // 4. Receive Shipment (RetailerMSP)
      setLog(`[4/4] RetailerMSP: Confirming receipt at CityGeneralHospital...`);
      await shipmentApi.receive(id, 'Received in pristine condition');

      setLog(`✅ Scenario 1 Complete: Shipment ${id} successfully delivered with 100% temperature compliance!`);
      onRefresh();
      onSelectShipment(id);
    } catch (err: any) {
      setLog(`❌ Error running scenario: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const runBreachScenario = async () => {
    setLoading(true);
    setLog('Executing Temperature Excursion & Smart Contract Breach Scenario...');
    try {
      const id = `SHIP-BREACH-${Date.now().toString().slice(-4)}`;
      
      // 1. Create Shipment (ManufacturerMSP)
      setLog(`[1/4] ManufacturerMSP: Creating shipment ${id} (Product: COVID-19 mRNA Vials, Max: 4.0°C)...`);
      await shipmentApi.create({
        id,
        product: 'COVID-19 Vaccine Vials',
        description: 'Batch requiring strict 2°C - 4°C storage',
        quantity: 5000,
        unit: 'vials',
        recipient: 'MetroHospital',
        minTemperature: 2.0,
        maxTemperature: 4.0
      });

      // 2. Accept Custody (TransportMSP)
      setLog(`[2/4] TransportMSP: Accepting custody & dispatching ${id}...`);
      await shipmentApi.accept(id, 'SwiftLogistics');

      // 3. Normal Telemetry reading 3.0°C
      setLog(`[3/4] IoT Feeder: Ingesting reading 1: 3.0°C (Compliant)...`);
      await shipmentApi.recordTelemetry(id, {
        temperature: 3.0,
        humidity: 43.0,
        location: 'Distribution Center Cold-Bay'
      });

      // 4. Temperature Breach: 5.2°C (Exceeds 4.0°C maxTemp!)
      setLog(`[4/4] ⚠️ IoT Feeder: Ingesting reading 2: 5.2°C (Refrigeration Unit Fault)...`);
      await shipmentApi.recordTelemetry(id, {
        temperature: 5.2,
        humidity: 62.0,
        location: 'Highway Sector 9 - Refrigeration Compressor Failure'
      });

      setLog(`🚨 Smart Contract Action: Temperature 5.2°C > 4.0°C triggered immediate autonomous transition to COMPROMISED! Ledger updated.`);
      onRefresh();
      onSelectShipment(id);
    } catch (err: any) {
      setLog(`❌ Error running scenario: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/60 rounded-2xl border border-slate-800 p-5 shadow-lg backdrop-blur">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-white font-bold text-base">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span>Interactive Academic Demonstration Scenarios</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Execute verified lifecycle workflows defined in <code className="text-cyan-300">abstract.txt</code> to test autonomous smart contract rules on the blockchain ledger.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={runNormalScenario}
            disabled={loading}
            className="px-4 py-2.5 rounded-xl bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600/30 border border-emerald-500/40 text-xs font-semibold flex items-center space-x-2 transition-all disabled:opacity-50 shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>1-Click: Scenario A (Compliant Flow)</span>
          </button>

          <button
            onClick={runBreachScenario}
            disabled={loading}
            className="px-4 py-2.5 rounded-xl bg-rose-600/20 text-rose-300 hover:bg-rose-600/30 border border-rose-500/40 text-xs font-semibold flex items-center space-x-2 transition-all disabled:opacity-50 shadow-sm"
          >
            <Flame className="w-4 h-4 text-rose-400" />
            <span>1-Click: Scenario B (5.2°C Breach &rarr; COMPROMISED)</span>
          </button>
        </div>
      </div>

      {log && (
        <div className="mt-4 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300 flex items-center justify-between animate-fadeIn">
          <span>{log}</span>
          <button onClick={() => setLog(null)} className="text-slate-500 hover:text-slate-300 text-xs ml-2">Clear</button>
        </div>
      )}
    </div>
  );
};
