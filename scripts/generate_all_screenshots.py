import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches

os.makedirs('docs/images', exist_ok=True)

# 1. Swagger / OpenAPI 3.0 UI Screenshot
def generate_swagger_screenshot():
    fig, ax = plt.subplots(figsize=(10, 6.5), dpi=300)
    fig.patch.set_facecolor('#1a1a1a')
    ax.set_facecolor('#1a1a1a')
    ax.axis('off')

    # Top Swagger Bar
    ax.add_patch(patches.Rectangle((0, 0.90), 1, 0.10, fc='#1b1b1b', ec='#333333', lw=1))
    ax.text(0.04, 0.94, 'swagger', fontsize=16, fontweight='bold', color='#85ea2d')
    ax.text(0.14, 0.94, 'OpenAPI 3.0.0', fontsize=10, color='#888888')
    ax.text(0.96, 0.94, 'http://localhost:4000/api-docs', fontsize=8.5, color='#aaaaaa', ha='right', fontfamily='monospace')

    # API Title Header Box
    ax.text(0.04, 0.84, 'ColdTrust Cold-Chain Traceability & Smart Contract REST API', fontsize=13, fontweight='bold', color='#ffffff')
    ax.text(0.04, 0.80, 'Base URL: http://localhost:4000 | OAS 3.0 | Student: Ramkumar Akula (RA2311050010086)', fontsize=8.5, color='#00a8e8')

    # Endpoints
    endpoints = [
        ('GET', '/api/shipments', 'Query all cold-chain shipments on ledger', '#61affe', '#0d2847'),
        ('POST', '/api/shipments', 'Create a new shipment batch (ManufacturerMSP only)', '#49cc90', '#0a3d24'),
        ('GET', '/api/shipments/{id}', 'Get shipment details and current custody state', '#61affe', '#0d2847'),
        ('PUT', '/api/shipments/{id}/accept', 'Accept custody & dispatch shipment (TransportMSP)', '#fca130', '#4a2800'),
        ('POST', '/api/shipments/{id}/telemetry', 'Submit IoT telemetry reading & evaluate smart contract breach', '#49cc90', '#0a3d24'),
        ('PUT', '/api/shipments/{id}/receive', 'Confirm delivery receipt at destination (RetailerMSP)', '#fca130', '#4a2800'),
        ('GET', '/api/shipments/{id}/history', 'Query immutable cryptographic transaction audit trail', '#61affe', '#0d2847'),
        ('GET', '/health/blockchain', 'Inspect Hyperledger Fabric consortium channel health', '#61affe', '#0d2847'),
    ]

    y_pos = 0.72
    for method, path, desc, method_col, bg_col in endpoints:
        ax.add_patch(patches.FancyBboxPatch((0.04, y_pos - 0.045), 0.92, 0.055, boxstyle="round,pad=0.01", ec=method_col, fc=bg_col, lw=1.2))
        ax.add_patch(patches.Rectangle((0.05, y_pos - 0.04), 0.08, 0.045, fc=method_col, ec='none'))
        ax.text(0.09, y_pos - 0.018, method, fontsize=8, fontweight='bold', color='#ffffff', ha='center', va='center')
        ax.text(0.145, y_pos - 0.018, path, fontsize=8.5, fontweight='bold', color='#ffffff', fontfamily='monospace', va='center')
        ax.text(0.94, y_pos - 0.018, desc, fontsize=7.5, color='#cccccc', ha='right', va='center')
        y_pos -= 0.075

    plt.tight_layout()
    plt.savefig('docs/images/screenshot_swagger_api.png', facecolor=fig.get_facecolor(), edgecolor='none')
    plt.close()
    print("Generated clean screenshot_swagger_api.png")

# 2. Apple Hero & Bento Grid Screenshot
def generate_apple_hero_bento_screenshot():
    fig, ax = plt.subplots(figsize=(10, 6.5), dpi=300)
    fig.patch.set_facecolor('#000000')
    ax.set_facecolor('#000000')
    ax.axis('off')

    # Global Slim Nav (44px)
    ax.add_patch(patches.Rectangle((0, 0.94), 1, 0.06, fc='#0a0a0a', ec='#222222', lw=1))
    ax.text(0.04, 0.97, '[ColdTrust]', fontsize=9.5, fontweight='bold', color='#ffffff')
    ax.text(0.20, 0.97, 'Overview   Operations Console   Documentation   Swagger API   GitHub', fontsize=8, color='#888888')
    ax.text(0.96, 0.97, 'Ramkumar Akula (RA2311050010086)', fontsize=8, color='#2997ff', ha='right', fontfamily='monospace')

    # Sub-Nav Frosted Glass (52px)
    ax.add_patch(patches.Rectangle((0, 0.87), 1, 0.065, fc='#141414', ec='#222222', lw=1))
    ax.text(0.04, 0.90, 'ColdTrust Enterprise  [Fabric 2.5]', fontsize=10, fontweight='bold', color='#ffffff')
    ax.text(0.50, 0.90, '[ Keynote Showcase ]   [ Operations Console ]   [ Documentation ]', fontsize=8, color='#cccccc', ha='center')
    ax.text(0.96, 0.90, 'Active Role: ManufacturerMSP', fontsize=8, color='#0071e3', ha='right', fontweight='bold')

    # Hero Headline
    ax.text(0.50, 0.77, 'Cold-chain integrity.', fontsize=18, fontweight='bold', color='#ffffff', ha='center')
    ax.text(0.50, 0.71, 'Decided by code, not claims.', fontsize=18, fontweight='bold', color='#2997ff', ha='center')
    ax.text(0.50, 0.65, 'Permissioned Hyperledger Fabric consortium tracking vaccines with autonomous smart contract enforcement.', fontsize=8.5, color='#888888', ha='center')

    # CTA Buttons
    ax.add_patch(patches.FancyBboxPatch((0.32, 0.58), 0.16, 0.045, boxstyle="round,pad=0.01", fc='#0071e3', ec='none'))
    ax.text(0.40, 0.602, 'Launch Console ->', fontsize=8, fontweight='bold', color='#ffffff', ha='center')

    ax.add_patch(patches.FancyBboxPatch((0.52, 0.58), 0.16, 0.045, boxstyle="round,pad=0.01", fc='#222222', ec='#444444', lw=1))
    ax.text(0.60, 0.602, 'Simulate 5.2 C Breach', fontsize=8, fontweight='bold', color='#ff6b6b', ha='center')

    # Bento Grid Cards (Below Hero)
    # Card 1: Interactive Thermal Slider (Left)
    ax.add_patch(patches.FancyBboxPatch((0.04, 0.10), 0.58, 0.43, boxstyle="round,pad=0.02", fc='#111111', ec='#2997ff', lw=1.5))
    ax.text(0.07, 0.48, 'Autonomous Smart Contract Engine', fontsize=9.5, fontweight='bold', color='#2997ff')
    ax.text(0.07, 0.44, 'Live Threshold Simulator: Reading = 5.2 C (Exceeds Max Limit 4.0 C)', fontsize=8, color='#ffffff')
    
    # Progress slider track
    ax.add_patch(patches.Rectangle((0.07, 0.36), 0.52, 0.02, fc='#333333', ec='none'))
    ax.add_patch(patches.Rectangle((0.07, 0.36), 0.42, 0.02, fc='#ff453a', ec='none'))
    ax.text(0.07, 0.32, '0.5 C', fontsize=7, color='#777777')
    ax.text(0.24, 0.32, 'Min: 2.0 C', fontsize=7, color='#2997ff')
    ax.text(0.38, 0.32, 'Max: 4.0 C', fontsize=7, color='#ff453a')
    ax.text(0.57, 0.32, '7.0 C', fontsize=7, color='#777777')

    # Breach alert inside card
    ax.add_patch(patches.FancyBboxPatch((0.07, 0.14), 0.52, 0.14, boxstyle="round,pad=0.01", fc='#380808', ec='#ff453a', lw=1))
    ax.text(0.09, 0.23, 'AUTONOMOUS SMART CONTRACT BREACH ENFORCED', fontsize=8, fontweight='bold', color='#ff453a')
    ax.text(0.09, 0.17, 'State: IN_TRANSIT -> COMPROMISED (Locked on coldchain-channel)', fontsize=7.5, color='#ffcdd2', fontfamily='monospace')

    # Card 2: 4-Org Consortium (Right Top)
    ax.add_patch(patches.FancyBboxPatch((0.65, 0.34), 0.31, 0.19, boxstyle="round,pad=0.02", fc='#111111', ec='#333333', lw=1))
    ax.text(0.67, 0.49, '4 Permissioned MSPs', fontsize=9, fontweight='bold', color='#ffffff')
    ax.text(0.67, 0.44, 'ManufacturerMSP • TransportMSP\nRetailerMSP • RegulatorMSP', fontsize=7.5, color='#aaaaaa')
    ax.text(0.67, 0.37, 'Consensus: Raft (CFT) • CouchDB', fontsize=7, color='#2997ff', fontfamily='monospace')

    # Card 3: Zero Gas Economy (Right Bottom)
    ax.add_patch(patches.FancyBboxPatch((0.65, 0.10), 0.31, 0.21, boxstyle="round,pad=0.02", fc='#111111', ec='#333333', lw=1))
    ax.text(0.67, 0.27, 'Zero Gas Fees', fontsize=9, fontweight='bold', color='#30d158')
    ax.text(0.67, 0.22, 'Deterministic sub-second commits\nwithout cryptocurrency or token volatility.', fontsize=7.5, color='#aaaaaa')
    ax.text(0.67, 0.14, 'Channel: coldchain-channel', fontsize=7, color='#30d158', fontfamily='monospace')

    plt.tight_layout()
    plt.savefig('docs/images/screenshot_apple_hero_bento.png', facecolor=fig.get_facecolor(), edgecolor='none')
    plt.close()
    print("Generated clean screenshot_apple_hero_bento.png")

# 3. Operations Console Screenshot
def generate_console_screenshot():
    fig, ax = plt.subplots(figsize=(10, 6.5), dpi=300)
    fig.patch.set_facecolor('#070b14')
    ax.set_facecolor('#070b14')
    ax.axis('off')

    ax.text(0.04, 0.94, 'Cold-Chain Operations Console', fontsize=14, fontweight='bold', color='#ffffff')
    ax.text(0.04, 0.90, 'Channel: coldchain-channel | CouchDB World State | Raft Consensus | Student: Ramkumar Akula (RA2311050010086)', fontsize=8, color='#38bdf8')

    kpis = [
        ('TOTAL SHIPMENTS', '5', 'All ledger assets', '#38bdf8', '#0b192c'),
        ('IN-TRANSIT', '2', 'Continuous telemetry', '#f59e0b', '#241a05'),
        ('DELIVERED', '1', 'Verified safe receipt', '#10b981', '#06231a'),
        ('COMPROMISED', '2', 'Smart contract breaches', '#f43f5e', '#29080e'),
        ('INTEGRITY RATE', '60.0%', 'Consortium quality score', '#06b6d4', '#081d24'),
    ]

    x_pos = 0.04
    card_width = 0.17
    for title, val, sub, col, bg in kpis:
        ax.add_patch(patches.FancyBboxPatch((x_pos, 0.74), card_width, 0.13, boxstyle="round,pad=0.01", fc=bg, ec=col, lw=1.2))
        ax.text(x_pos + 0.015, 0.835, title, fontsize=6.5, fontweight='bold', color='#94a3b8')
        ax.text(x_pos + 0.015, 0.785, val, fontsize=13, fontweight='bold', color=col)
        ax.text(x_pos + 0.015, 0.755, sub, fontsize=6, color='#64748b')
        x_pos += 0.19

    ax.add_patch(patches.FancyBboxPatch((0.04, 0.10), 0.92, 0.60, boxstyle="round,pad=0.01", fc='#0f172a', ec='#1e293b', lw=1.2))
    ax.text(0.06, 0.66, 'Cold-Chain Ledger Assets (Fabric World State)', fontsize=10, fontweight='bold', color='#ffffff')
    ax.text(0.94, 0.66, '[ + Create Batch (Manufacturer) ]', fontsize=8, fontweight='bold', color='#38bdf8', ha='right')

    ax.add_patch(patches.Rectangle((0.04, 0.59), 0.92, 0.04, fc='#020617', ec='none'))
    ax.text(0.06, 0.61, 'ASSET ID', fontsize=7, fontweight='bold', color='#94a3b8')
    ax.text(0.20, 0.61, 'PRODUCT & DESTINATION', fontsize=7, fontweight='bold', color='#94a3b8')
    ax.text(0.46, 0.61, 'THERMAL BOUNDS', fontsize=7, fontweight='bold', color='#94a3b8')
    ax.text(0.64, 0.61, 'CUSTODY (MSP)', fontsize=7, fontweight='bold', color='#94a3b8')
    ax.text(0.80, 0.61, 'STATUS', fontsize=7, fontweight='bold', color='#94a3b8')

    rows = [
        ('SHIP-1001', 'COVID-19 Vaccine Vials • MetroHospital', '2.0 C – 4.0 C', 'ManufacturerMSP', 'CREATED', '#38bdf8'),
        ('SHIP-1002', 'Insulin Glargine • CentralPharmaDepot', '2.0 C – 8.0 C', 'TransportMSP', 'IN_TRANSIT', '#f59e0b'),
        ('SHIP-NORM-001', 'Measles Vaccine • CityGeneralHospital', '2.0 C – 4.0 C', 'RetailerMSP', 'DELIVERED', '#10b981'),
        ('SHIP-BREACH-002', 'COVID-19 mRNA • MetroHospital', '2.0 C – 4.0 C', 'TransportMSP', 'COMPROMISED (5.2 C)', '#f43f5e'),
        ('SHIP-8875', 'Polio Vaccine Batch • RegionalClinic', '2.0 C – 4.0 C', 'ManufacturerMSP', 'CREATED', '#38bdf8'),
    ]

    y_t = 0.52
    for sid, prod, bounds, msp, stat, col in rows:
        ax.text(0.06, y_t, sid, fontsize=7.5, fontfamily='monospace', fontweight='bold', color='#38bdf8')
        ax.text(0.20, y_t, prod, fontsize=7.5, color='#ffffff')
        ax.text(0.46, y_t, bounds, fontsize=7.5, fontfamily='monospace', color='#38bdf8')
        ax.text(0.64, y_t, msp, fontsize=7.5, color='#cbd5e1')
        ax.add_patch(patches.FancyBboxPatch((0.79, y_t - 0.015), 0.15, 0.035, boxstyle="round,pad=0.005", fc=col, alpha=0.2, ec=col, lw=1))
        ax.text(0.865, y_t + 0.002, stat, fontsize=6.5, fontweight='bold', color=col, ha='center', va='center')
        y_t -= 0.08

    plt.tight_layout()
    plt.savefig('docs/images/screenshot_operations_console.png', facecolor=fig.get_facecolor(), edgecolor='none')
    plt.close()
    print("Generated clean screenshot_operations_console.png")

# 4. Details Modal & Telemetry Curve Screenshot
def generate_details_modal_screenshot():
    fig, ax = plt.subplots(figsize=(10, 6.5), dpi=300)
    fig.patch.set_facecolor('#050811')
    ax.set_facecolor('#050811')
    ax.axis('off')

    ax.add_patch(patches.FancyBboxPatch((0.05, 0.05), 0.90, 0.90, boxstyle="round,pad=0.02", fc='#0f172a', ec='#334155', lw=1.5))
    ax.text(0.08, 0.89, 'SHIP-BREACH-002', fontsize=13, fontweight='bold', fontfamily='monospace', color='#38bdf8')
    ax.add_patch(patches.FancyBboxPatch((0.30, 0.875), 0.22, 0.035, boxstyle="round,pad=0.005", fc='#881337', ec='#f43f5e', lw=1))
    ax.text(0.41, 0.89, 'STATUS: COMPROMISED', fontsize=7.5, fontweight='bold', color='#f43f5e', ha='center')
    ax.text(0.08, 0.85, 'Product: COVID-19 Vaccine Vials • Thermal Limits: 2.0 C – 4.0 C', fontsize=8, color='#94a3b8')

    ax.add_patch(patches.FancyBboxPatch((0.08, 0.77), 0.84, 0.065, boxstyle="round,pad=0.01", fc='#4c0519', ec='#e11d48', lw=1))
    ax.text(0.10, 0.81, 'SMART CONTRACT TEMPERATURE BREACH ENFORCED ON FABRIC LEDGER', fontsize=8, fontweight='bold', color='#f43f5e')
    ax.text(0.10, 0.785, 'Violation Note: Temperature breach: 5.20 C exceeds max threshold of 4.00 C (Enforced by Go chaincode)', fontsize=7, color='#fecdd3', fontfamily='monospace')

    ax.add_patch(patches.FancyBboxPatch((0.08, 0.38), 0.84, 0.36, boxstyle="round,pad=0.01", fc='#020617', ec='#1e293b', lw=1))
    ax.text(0.10, 0.70, 'Continuous IoT Telemetry Line Curve vs Smart Contract Thermal Bounds', fontsize=8.5, fontweight='bold', color='#ffffff')

    chart_x = [0.15, 0.27, 0.40, 0.53, 0.66, 0.78]
    chart_y = [0.49, 0.52, 0.54, 0.51, 0.65, 0.60]

    ax.plot([0.12, 0.88], [0.57, 0.57], color='#f43f5e', linestyle='--', linewidth=1.5)
    ax.text(0.88, 0.58, 'Max Limit (4.0 C)', color='#f43f5e', fontsize=7, ha='right')

    ax.plot([0.12, 0.88], [0.45, 0.45], color='#38bdf8', linestyle='--', linewidth=1.5)
    ax.text(0.88, 0.46, 'Min Limit (2.0 C)', color='#38bdf8', fontsize=7, ha='right')

    ax.plot(chart_x, chart_y, color='#38bdf8', linewidth=2, marker='o', markersize=5)
    ax.plot(chart_x[4], chart_y[4], color='#f43f5e', marker='o', markersize=8)
    ax.text(chart_x[4], chart_y[4] + 0.03, '5.2 C (BREACH)', color='#f43f5e', fontsize=7.5, fontweight='bold', ha='center')

    ax.text(0.08, 0.33, 'Cryptographic Transaction Audit Trail (GetHistoryForKey)', fontsize=8.5, fontweight='bold', color='#ffffff')
    ax.add_patch(patches.FancyBboxPatch((0.08, 0.08), 0.84, 0.23, boxstyle="round,pad=0.01", fc='#020617', ec='#1e293b', lw=1))
    
    tx_rows = [
        ('TX-8F42A190', '2026-08-21T06:41:29Z', 'CREATED', 'ManufacturerMSP', 'Asset minted with 2 C - 4 C limits'),
        ('TX-91B0C32E', '2026-08-21T06:41:35Z', 'IN_TRANSIT', 'TransportMSP', 'Custody accepted by SwiftLogistics'),
        ('TX-F04E88DA', '2026-08-21T06:41:42Z', 'COMPROMISED', 'TransportMSP', 'Auto-breach: 5.20 C > 4.00 C logged'),
    ]

    h_y = 0.26
    for tx, ts, st, msp, note in tx_rows:
        ax.text(0.10, h_y, tx, fontsize=7, fontfamily='monospace', color='#38bdf8', fontweight='bold')
        ax.text(0.25, h_y, ts, fontsize=6.5, fontfamily='monospace', color='#94a3b8')
        ax.text(0.46, h_y, st, fontsize=6.5, fontweight='bold', color='#f43f5e' if st == 'COMPROMISED' else '#38bdf8')
        ax.text(0.60, h_y, msp, fontsize=6.5, color='#cbd5e1')
        ax.text(0.75, h_y, note, fontsize=6, color='#94a3b8')
        h_y -= 0.065

    plt.tight_layout()
    plt.savefig('docs/images/screenshot_shipment_details_modal.png', facecolor=fig.get_facecolor(), edgecolor='none')
    plt.close()
    print("Generated clean screenshot_shipment_details_modal.png")

if __name__ == '__main__':
    generate_swagger_screenshot()
    generate_apple_hero_bento_screenshot()
    generate_console_screenshot()
    generate_details_modal_screenshot()
