import React from 'react';
import { Shipment } from '../types';
import { Package, Truck, CheckCircle2, AlertTriangle, ShieldCheck, ThermometerSnowflake } from 'lucide-react';

interface KpiCardsProps {
  shipments: Shipment[];
}

export const KpiCards: React.FC<KpiCardsProps> = ({ shipments }) => {
  const total = shipments.length;
  const inTransit = shipments.filter(s => s.status === 'IN_TRANSIT').length;
  const delivered = shipments.filter(s => s.status === 'DELIVERED').length;
  const compromised = shipments.filter(s => s.status === 'COMPROMISED').length;
  
  const complianceRate = total > 0 
    ? (((total - compromised) / total) * 100).toFixed(1) 
    : '100.0';

  const cards = [
    {
      title: 'Total Tracked Shipments',
      value: total,
      sub: 'All blockchain assets',
      icon: Package,
      color: 'text-blue-400',
      bg: 'from-blue-950/40 to-slate-900/40',
      border: 'border-blue-900/40'
    },
    {
      title: 'Active In-Transit',
      value: inTransit,
      sub: 'Monitored via IoT telemetry',
      icon: Truck,
      color: 'text-amber-400',
      bg: 'from-amber-950/40 to-slate-900/40',
      border: 'border-amber-900/40'
    },
    {
      title: 'Delivered (Secure)',
      value: delivered,
      sub: 'Verified at destination',
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bg: 'from-emerald-950/40 to-slate-900/40',
      border: 'border-emerald-900/40'
    },
    {
      title: 'Compromised Breaches',
      value: compromised,
      sub: 'Autonomous contract breach triggers',
      icon: AlertTriangle,
      color: 'text-rose-400',
      bg: 'from-rose-950/40 to-slate-900/40',
      border: 'border-rose-900/40'
    },
    {
      title: 'Cold-Chain Integrity Rate',
      value: `${complianceRate}%`,
      sub: 'Consortium quality score',
      icon: ShieldCheck,
      color: 'text-cyan-400',
      bg: 'from-cyan-950/40 to-slate-900/40',
      border: 'border-cyan-900/40'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className={`p-5 rounded-2xl bg-gradient-to-b ${card.bg} border ${card.border} shadow-lg backdrop-blur flex flex-col justify-between transition-all hover:translate-y-[-2px]`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{card.title}</span>
              <div className={`p-2 rounded-xl bg-slate-900/80 border border-slate-800 ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-4">
              <div className={`text-3xl font-extrabold tracking-tight ${card.color}`}>{card.value}</div>
              <div className="text-xs text-slate-400 mt-1">{card.sub}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
