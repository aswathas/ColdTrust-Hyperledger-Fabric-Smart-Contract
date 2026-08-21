import React, { useState } from 'react';
import { Shipment } from '../types';
import { shipmentApi } from '../services/api';
import { X, Thermometer, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface TelemetryModalProps {
  shipment: Shipment;
  onClose: () => void;
  onSuccess: () => void;
}

export const TelemetryModal: React.FC<TelemetryModalProps> = ({ shipment, onClose, onSuccess }) => {
  const [temperature, setTemperature] = useState<number>(3.0);
  const [humidity, setHumidity] = useState<number>(45.0);
  const [location, setLocation] = useState<string>('Highway Hub 4 - Distribution Checkpoint');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isBreach = temperature > shipment.maxTemperature || temperature < shipment.minTemperature;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await shipmentApi.recordTelemetry(shipment.id, {
        temperature: Number(temperature),
        humidity: Number(humidity),
        location
      });
      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Failed to record telemetry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-fadeIn">
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-cyan-950/80 border border-cyan-800 text-cyan-400 rounded-xl">
              <Thermometer className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Ingest IoT Sensor Telemetry</h3>
              <p className="text-xs text-slate-400">Environmental Data Feeder (Target: {shipment.id})</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {error && (
            <div className="p-3 bg-rose-950/60 border border-rose-800 rounded-xl text-rose-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Temperature (°C)</label>
              <input
                type="number"
                step="0.1"
                required
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-slate-300 font-semibold block mb-1">Relative Humidity (%)</label>
              <input
                type="number"
                step="0.5"
                required
                min="0"
                max="100"
                value={humidity}
                onChange={(e) => setHumidity(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono text-sm focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">GPS Location / Transit Hub</label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-cyan-500 focus:outline-none"
            />
          </div>

          {/* Dynamic Smart Contract Rule Simulation Preview */}
          <div className={`p-4 rounded-xl border ${isBreach ? 'bg-rose-950/40 border-rose-800 text-rose-300' : 'bg-emerald-950/40 border-emerald-800 text-emerald-300'}`}>
            <div className="flex items-center space-x-2 font-bold mb-1">
              {isBreach ? (
                <>
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>PREVIEW: Smart Contract Temperature Breach Triggered!</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>PREVIEW: Reading is within safe thermal bounds ({shipment.minTemperature}°C – {shipment.maxTemperature}°C)</span>
                </>
              )}
            </div>
            <p className="text-[11px] opacity-90">
              {isBreach 
                ? `Reading of ${temperature}°C violates thermal limits [${shipment.minTemperature}°C to ${shipment.maxTemperature}°C]. Smart contract will immediately switch shipment status to COMPROMISED on the blockchain ledger.`
                : `Reading of ${temperature}°C is compliant. Status will remain ${shipment.status}.`}
            </p>
          </div>

          {/* Quick preset buttons for testing */}
          <div className="flex items-center space-x-2 text-[11px]">
            <span className="text-slate-500">Quick Test:</span>
            <button
              type="button"
              onClick={() => setTemperature(3.0)}
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 font-mono"
            >
              3.0°C (Compliant)
            </button>
            <button
              type="button"
              onClick={() => setTemperature(5.2)}
              className="px-2.5 py-1 rounded bg-rose-950/80 hover:bg-rose-900 border border-rose-800 text-rose-300 font-mono"
            >
              5.2°C (Breach Example)
            </button>
          </div>

          <div className="pt-4 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold shadow-lg shadow-cyan-600/20 disabled:opacity-50"
            >
              {loading ? 'Submitting to Ledger...' : 'Submit IoT Reading'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
