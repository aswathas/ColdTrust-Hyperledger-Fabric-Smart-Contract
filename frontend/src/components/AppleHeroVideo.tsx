import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Play, ArrowRight, ThermometerSnowflake, Flame, Sparkles, Cpu, Layers } from 'lucide-react';

interface AppleHeroVideoProps {
  onOpenConsole: () => void;
  onRunBreachScenario: () => void;
}

export const AppleHeroVideo: React.FC<AppleHeroVideoProps> = ({ onOpenConsole, onRunBreachScenario }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeTemp, setActiveTemp] = useState<number>(3.1);
  const [isBreached, setIsBreached] = useState<boolean>(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = 720);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = 720;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes for cold-chain network vortex
    const particles: { x: number; y: number; vx: number; vy: number; radius: number; alpha: number; color: string }[] = [];
    const colors = ['#0071e3', '#2997ff', '#38bdf8', '#0ea5e9', '#67e8f9'];

    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2.5 + 1,
        alpha: Math.random() * 0.7 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Gradient backdrop glow
      const grad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, width * 0.6);
      grad.addColorStop(0, 'rgba(0, 113, 227, 0.12)');
      grad.addColorStop(0.5, 'rgba(2, 132, 199, 0.04)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw interactive orbital rings (Consortium Channel visualizer)
      ctx.save();
      ctx.translate(width / 2, height / 2);
      
      ctx.beginPath();
      ctx.arc(0, 0, 220, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 310, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(41, 151, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 12]);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4 Peer Nodes Orbiting
      angle += 0.004;
      const orgs = [
        { name: 'ManufacturerMSP', r: 220, a: angle, col: '#0071e3' },
        { name: 'TransportMSP', r: 220, a: angle + Math.PI / 2, col: '#d97706' },
        { name: 'RetailerMSP', r: 220, a: angle + Math.PI, col: '#059669' },
        { name: 'RegulatorMSP', r: 220, a: angle + (3 * Math.PI) / 2, col: '#9333ea' },
      ];

      orgs.forEach(org => {
        const ox = Math.cos(org.a) * org.r;
        const oy = Math.sin(org.a) * org.r;
        
        ctx.beginPath();
        ctx.arc(ox, oy, 6, 0, Math.PI * 2);
        ctx.fillStyle = org.col;
        ctx.shadowColor = org.col;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = '10px -apple-system, sans-serif';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.textAlign = 'center';
        ctx.fillText(org.name, ox, oy + 16);
      });

      ctx.restore();

      // Particle movement & connections
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Connect nearby particles with subtle filament lines
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / 110) * 0.15;
            ctx.stroke();
            ctx.globalAlpha = 1.0;
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-[640px] md:min-h-[720px] flex items-center justify-center overflow-hidden bg-black text-white px-4 sm:px-6">
      
      {/* Background Animated Video Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-80 z-0"
      />

      {/* Atmospheric vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black pointer-events-none z-10" />

      {/* Hero Content Stack */}
      <div className="relative z-20 max-w-[980px] mx-auto text-center pt-8 pb-16 flex flex-col items-center">
        
        {/* Apple Pill Eyebrow */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/[0.08] border border-white/[0.15] text-[#2997ff] text-[13px] font-medium tracking-tight mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Hyperledger Fabric 2.5 • Academic Enterprise Project (2026-27)</span>
        </div>

        {/* Hero Display Headline (SF Pro Display, 56px, -0.28px letter spacing) */}
        <h1 className="text-[40px] sm:text-[56px] lg:text-[64px] font-semibold tracking-[-0.035em] leading-[1.06] text-white max-w-[850px] mb-5">
          Cold-chain integrity. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2997ff] via-cyan-300 to-white">
            Decided by code, not claims.
          </span>
        </h1>

        {/* Lead paragraph */}
        <p className="text-[17px] sm:text-[21px] font-normal leading-[1.4] text-[#a1a1a6] max-w-[680px] tracking-[-0.015em] mb-9">
          An enterprise permissioned consortium platform where vaccines, biologicals, and pharmaceuticals enforce their own thermal envelopes. Autonomous smart contracts. Zero cryptocurrency. 100% cryptographic auditability.
        </p>

        {/* Apple Pill CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-12">
          <button
            onClick={onOpenConsole}
            className="apple-btn-primary px-7 py-3 text-[15px] font-medium flex items-center space-x-2 shadow-lg shadow-[#0071e3]/30 w-full sm:w-auto justify-center"
          >
            <span>Launch Operations Console</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onRunBreachScenario}
            className="apple-btn-secondary px-6 py-3 text-[15px] font-medium flex items-center space-x-2 w-full sm:w-auto justify-center"
          >
            <Flame className="w-4 h-4 text-rose-400" />
            <span>Simulate 5.2°C Excursion</span>
          </button>
        </div>

        {/* Floating Glass Specs Ribbon */}
        <div className="apple-glass rounded-2xl p-4 sm:p-5 max-w-[840px] w-full grid grid-cols-2 md:grid-cols-4 gap-4 text-left border border-white/[0.12] shadow-2xl">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium block">Consortium Channel</span>
            <span className="text-[15px] font-semibold text-white font-mono mt-0.5 block">coldchain-channel</span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium block">Consensus Engine</span>
            <span className="text-[15px] font-semibold text-cyan-400 mt-0.5 block">Raft (CFT Orderer)</span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium block">Smart Contract</span>
            <span className="text-[15px] font-semibold text-emerald-400 mt-0.5 block font-mono">coldchain (Go)</span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium block">Threshold Breach</span>
            <span className="text-[15px] font-semibold text-rose-400 mt-0.5 block">T &gt; maxTemp &rarr; COMPROMISED</span>
          </div>
        </div>

      </div>

    </section>
  );
};
