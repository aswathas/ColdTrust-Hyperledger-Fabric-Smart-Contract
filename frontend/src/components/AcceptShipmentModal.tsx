import React, { useState } from 'react';
import { Shipment } from '../types';
import { shipmentApi } from '../services/api';
import { X, Truck } from 'lucide-react';

interface AcceptShipmentModalProps {
  shipment: Shipment;
  onClose: () => void;
  onSuccess: () => void;
}

export const AcceptShipmentModal: React.FC<AcceptShipmentModalProps> = ({ shipment, onClose, onSuccess }) => {
  const [carrier, setCarrier] = useState('SwiftLogistics');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await shipmentApi.accept(shipment.id, carrier);
      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'Failed to accept shipment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-fadeIn">
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-amber-950/80 border border-amber-800 text-amber-400 rounded-xl">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Accept Custody & Dispatch</h3>
              <p className="text-xs text-slate-400">TransportMSP Smart Contract Transaction</p>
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

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-slate-400">Target Shipment: <strong className="text-cyan-400 font-mono">{shipment.id}</strong></div>
            <div className="text-slate-400">Product: <strong className="text-white">{shipment.product}</strong></div>
            <div className="text-slate-400">Required Envelope: <strong className="text-cyan-300 font-mono">{shipment.minTemperature}°C – {shipment.maxTemperature}°C</strong></div>
          </div>

          <div>
            <label className="text-slate-300 font-semibold block mb-1">Carrier Fleet Name / Driver ID</label>
            <input
              type="text"
              required
              value={carrier}
              onChange={(e) => setCarrier(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-amber-500 focus:outline-none"
            />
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
              className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold shadow-lg shadow-amber-600/20 disabled:opacity-50"
            >
              {loading ? 'Committing...' : 'Confirm Custody Handover'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
