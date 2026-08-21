import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np

os.makedirs('docs/images', exist_ok=True)

# 1. Generate Telemetry Breach Chart
def generate_telemetry_chart():
    fig, ax = plt.subplots(figsize=(9, 4.5), dpi=300)
    fig.patch.set_facecolor('#0f172a')
    ax.set_facecolor('#0f172a')

    times = ['08:00', '09:30', '11:00', '12:30', '14:00', '15:15 (Breach)', '16:00 (Quarantine)']
    temps = [2.8, 3.1, 3.4, 3.2, 3.9, 5.2, 4.8]
    min_temp = 2.0
    max_temp = 4.0

    ax.plot(times, temps, marker='o', color='#38bdf8', linewidth=2.5, markersize=8, label='Sensor Telemetry (°C)')
    ax.axhline(y=max_temp, color='#f43f5e', linestyle='--', linewidth=2, label=f'Max Permissible Limit ({max_temp}°C)')
    ax.axhline(y=min_temp, color='#60a5fa', linestyle='--', linewidth=2, label=f'Min Permissible Limit ({min_temp}°C)')
    
    # Fill safe thermal zone
    ax.axhspan(min_temp, max_temp, alpha=0.15, color='#38bdf8', label='Safe Cold-Chain Envelope [2°C – 4°C]')

    # Annotate breach
    ax.annotate('Autonomous Smart Contract Breach Enforced\nStatus -> COMPROMISED (5.2°C > 4.0°C)',
                xy=('15:15 (Breach)', 5.2), xytext=('12:30', 5.6),
                arrowprops=dict(facecolor='#f43f5e', shrink=0.08, width=2, headwidth=8),
                color='#fecdd3', fontweight='bold', fontsize=9,
                bbox=dict(boxstyle='round,pad=0.5', facecolor='#881337', edgecolor='#f43f5e', alpha=0.9))

    ax.set_title('ColdTrust IoT Telemetry Curve & Smart Contract Threshold Enforcement (SHIP-1001)', color='#f8fafc', fontsize=12, fontweight='bold', pad=14)
    ax.set_xlabel('Transit Checkpoint Timeline', color='#94a3b8', fontsize=10, labelpad=8)
    ax.set_ylabel('Temperature (°C)', color='#94a3b8', fontsize=10, labelpad=8)
    ax.tick_params(colors='#94a3b8', labelsize=8.5)
    ax.grid(True, linestyle=':', alpha=0.3, color='#475569')
    ax.legend(facecolor='#1e293b', edgecolor='#334155', labelcolor='#f8fafc', loc='upper left', fontsize=8.5)
    ax.set_ylim(1.0, 6.2)

    plt.tight_layout()
    plt.savefig('docs/images/diagram_telemetry_breach.png', facecolor=fig.get_facecolor(), edgecolor='none')
    plt.close()
    print("Generated diagram_telemetry_breach.png")

# 2. Generate Lifecycle State Transition Diagram
def generate_lifecycle_diagram():
    fig, ax = plt.subplots(figsize=(10, 4), dpi=300)
    fig.patch.set_facecolor('#ffffff')
    ax.set_facecolor('#ffffff')
    ax.axis('off')

    # State boxes
    states = [
        ('CREATED', 0.1, 0.5, '#0284c7', 'ManufacturerMSP\nAsset Minted'),
        ('IN_TRANSIT', 0.4, 0.5, '#d97706', 'TransportMSP\nCustody & Telemetry'),
        ('DELIVERED', 0.8, 0.7, '#059669', 'RetailerMSP\nVerified Handover'),
        ('COMPROMISED', 0.8, 0.25, '#dc2626', 'Smart Contract Auto-Action\nTemp > maxTemp (e.g. 5.2°C)')
    ]

    for name, x, y, col, desc in states:
        box = patches.FancyBboxPatch((x-0.08, y-0.12), 0.16, 0.24, boxstyle="round,pad=0.03", ec=col, fc=col, alpha=0.15, lw=2)
        ax.add_patch(box)
        ax.text(x, y+0.04, name, ha='center', va='center', fontsize=10, fontweight='bold', color=col)
        ax.text(x, y-0.05, desc, ha='center', va='center', fontsize=7.5, color='#334155')

    # Arrows
    # 1 -> 2
    ax.annotate('', xy=(0.31, 0.5), xytext=(0.19, 0.5), arrowprops=dict(arrowstyle="->", color="#0284c7", lw=2))
    ax.text(0.25, 0.53, 'AcceptShipment()', ha='center', fontsize=7.5, fontweight='bold', color='#0284c7')

    # 2 -> 3 (Success)
    ax.annotate('', xy=(0.71, 0.7), xytext=(0.49, 0.55), arrowprops=dict(arrowstyle="->", color="#059669", lw=2))
    ax.text(0.60, 0.68, 'ReceiveShipment()\n(Compliant)', ha='center', fontsize=7.5, fontweight='bold', color='#059669')

    # 2 -> 4 (Violation)
    ax.annotate('', xy=(0.71, 0.25), xytext=(0.49, 0.45), arrowprops=dict(arrowstyle="->", color="#dc2626", lw=2, linestyle='--'))
    ax.text(0.60, 0.32, 'RecordTelemetry()\n[Temp > maxTemp]', ha='center', fontsize=7.5, fontweight='bold', color='#dc2626')

    ax.set_title('ColdTrust State Transition Lifecycle & Smart Contract Breach Trigger', fontsize=12, fontweight='bold', color='#0f172a', pad=15)
    plt.tight_layout()
    plt.savefig('docs/images/diagram_lifecycle.png', facecolor=fig.get_facecolor(), edgecolor='none')
    plt.close()
    print("Generated diagram_lifecycle.png")

# 3. Generate Consortium Architecture Diagram
def generate_architecture_diagram():
    fig, ax = plt.subplots(figsize=(10, 5), dpi=300)
    fig.patch.set_facecolor('#ffffff')
    ax.set_facecolor('#ffffff')
    ax.axis('off')

    # Layer 1: Frontend & Backend
    ax.add_patch(patches.FancyBboxPatch((0.05, 0.72), 0.4, 0.22, boxstyle="round,pad=0.02", ec='#0284c7', fc='#f0f9ff', lw=1.5))
    ax.text(0.25, 0.88, 'Client Presentation Layer', ha='center', fontsize=9, fontweight='bold', color='#0369a1')
    ax.text(0.25, 0.81, 'React 18 + Vite + TailwindCSS Operations Console', ha='center', fontsize=8, color='#334155')
    ax.text(0.25, 0.75, 'Role Switcher • Telemetry Chart • Custody Stepper • Audit Log', ha='center', fontsize=7, color='#64748b')

    ax.add_patch(patches.FancyBboxPatch((0.55, 0.72), 0.4, 0.22, boxstyle="round,pad=0.02", ec='#4f46e5', fc='#eef2ff', lw=1.5))
    ax.text(0.75, 0.88, 'Backend REST API Gateway', ha='center', fontsize=9, fontweight='bold', color='#4338ca')
    ax.text(0.75, 0.81, 'Node.js + TypeScript + Express + Zod + Winston', ha='center', fontsize=8, color='#334155')
    ax.text(0.75, 0.75, 'Routes -> Controllers -> Services -> Fabric Gateway Adapter', ha='center', fontsize=7, color='#64748b')

    # Arrow Layer 1 -> Layer 2
    ax.annotate('', xy=(0.50, 0.65), xytext=(0.50, 0.72), arrowprops=dict(arrowstyle="<->", color="#334155", lw=1.5))
    ax.text(0.50, 0.67, 'gRPC / fabric-gateway', ha='center', fontsize=7.5, color='#475569', backgroundcolor='#ffffff')

    # Layer 2: Consortium Channel
    ax.add_patch(patches.FancyBboxPatch((0.05, 0.15), 0.9, 0.46, boxstyle="round,pad=0.03", ec='#0f172a', fc='#f8fafc', lw=2))
    ax.text(0.50, 0.56, 'Hyperledger Fabric 2.5.x Consortium (Channel: coldchain-channel)', ha='center', fontsize=10, fontweight='bold', color='#0f172a')

    # 4 Orgs
    orgs = [
        ('ManufacturerMSP', 0.16, 0.35, '#0284c7'),
        ('TransportMSP', 0.38, 0.35, '#d97706'),
        ('RetailerMSP', 0.62, 0.35, '#059669'),
        ('RegulatorMSP', 0.84, 0.35, '#7c3aed')
    ]

    for name, x, y, col in orgs:
        ax.add_patch(patches.FancyBboxPatch((x-0.09, y-0.12), 0.18, 0.24, boxstyle="round,pad=0.02", ec=col, fc='#ffffff', lw=1.5))
        ax.text(x, y+0.05, name, ha='center', fontsize=8, fontweight='bold', color=col)
        ax.text(x, y-0.01, 'Peer + CouchDB', ha='center', fontsize=7, color='#475569')
        ax.text(x, y-0.06, 'coldchain CC', ha='center', fontsize=6.5, fontfamily='monospace', color='#0284c7')

    # Raft Orderer
    ax.add_patch(patches.FancyBboxPatch((0.35, 0.02), 0.3, 0.08, boxstyle="round,pad=0.01", ec='#475569', fc='#f1f5f9', lw=1))
    ax.text(0.50, 0.06, 'Raft Ordering Service (orderer.coldtrust.com:7050)', ha='center', fontsize=7.5, fontweight='bold', color='#334155')

    ax.set_title('ColdTrust Permissioned Consortium Architecture', fontsize=12, fontweight='bold', color='#0f172a', pad=15)
    plt.tight_layout()
    plt.savefig('docs/images/diagram_architecture.png', facecolor=fig.get_facecolor(), edgecolor='none')
    plt.close()
    print("Generated diagram_architecture.png")

if __name__ == '__main__':
    generate_telemetry_chart()
    generate_lifecycle_diagram()
    generate_architecture_diagram()
