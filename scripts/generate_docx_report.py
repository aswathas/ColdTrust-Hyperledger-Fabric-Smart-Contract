import os
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=80, bottom=80, left=140, right=140):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
    tcPr.append(tcMar)

def add_callout(doc, title, text, border_color="0284C7", bg_color="F0F9FF"):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    set_cell_background(cell, bg_color)
    set_cell_margins(cell, top=120, bottom=120, left=180, right=180)
    
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'<w:tcBorders {nsdecls("w")}><w:left w:val="single" w:sz="24" w:space="0" w:color="{border_color}"/><w:top w:val="none"/><w:right w:val="none"/><w:bottom w:val="none"/></w:tcBorders>')
    tcPr.append(borders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(2)
    run_t = p.add_run(title + "\n")
    run_t.bold = True
    run_t.font.name = 'Calibri'
    run_t.font.size = Pt(10.5)
    run_t.font.color.rgb = RGBColor(12, 74, 110)
    
    run_b = p.add_run(text)
    run_b.font.name = 'Calibri'
    run_b.font.size = Pt(9.5)
    run_b.font.color.rgb = RGBColor(51, 65, 85)
    
    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0)
    sp.paragraph_format.space_after = Pt(4)

def add_code_block(doc, code_text):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    set_cell_background(cell, "0F172A")
    set_cell_margins(cell, top=100, bottom=100, left=160, right=160)
    
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'<w:tcBorders {nsdecls("w")}><w:left w:val="single" w:sz="18" w:space="0" w:color="38BDF8"/><w:top w:val="none"/><w:right w:val="none"/><w:bottom w:val="none"/></w:tcBorders>')
    tcPr.append(borders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 1.1
    run = p.add_run(code_text.strip())
    run.font.name = 'Consolas'
    run.font.size = Pt(8.5)
    run.font.color.rgb = RGBColor(224, 242, 254)
    
    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0)
    sp.paragraph_format.space_after = Pt(4)

def add_heading_1(doc, text):
    h = doc.add_heading(text, level=1)
    h.paragraph_format.space_before = Pt(18)
    h.paragraph_format.space_after = Pt(6)
    h.paragraph_format.keep_with_next = True
    for run in h.runs:
        run.font.name = 'Calibri'
        run.font.size = Pt(16)
        run.font.bold = True
        run.font.color.rgb = RGBColor(15, 23, 42)
    return h

def add_heading_2(doc, text):
    h = doc.add_heading(text, level=2)
    h.paragraph_format.space_before = Pt(13)
    h.paragraph_format.space_after = Pt(4)
    h.paragraph_format.keep_with_next = True
    for run in h.runs:
        run.font.name = 'Calibri'
        run.font.size = Pt(13)
        run.font.bold = True
        run.font.color.rgb = RGBColor(2, 132, 199)
    return h

def add_body_p(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(5)
    p.paragraph_format.line_spacing = 1.15
    run = p.add_run(text)
    run.font.name = 'Calibri'
    run.font.size = Pt(10.5)
    run.font.color.rgb = RGBColor(30, 41, 59)
    return p

def add_bullet(doc, bold_prefix, text):
    p = doc.add_paragraph(style='List Bullet')
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.line_spacing = 1.15
    run_b = p.add_run(bold_prefix)
    run_b.font.name = 'Calibri'
    run_b.font.size = Pt(10.5)
    run_b.font.bold = True
    run_b.font.color.rgb = RGBColor(15, 23, 42)
    
    run_t = p.add_run(text)
    run_t.font.name = 'Calibri'
    run_t.font.size = Pt(10.5)
    run_t.font.color.rgb = RGBColor(51, 65, 85)
    return p

def add_table_data(doc, headers, rows):
    tbl = doc.add_table(rows=len(rows)+1, cols=len(headers))
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    
    for c_idx, h in enumerate(headers):
        cell = tbl.cell(0, c_idx)
        set_cell_background(cell, "0F172A")
        set_cell_margins(cell, top=80, bottom=80, left=120, right=120)
        p = cell.paragraphs[0]
        run = p.add_run(h)
        run.font.name = 'Calibri'
        run.font.size = Pt(9.5)
        run.font.bold = True
        run.font.color.rgb = RGBColor(255, 255, 255)
        
    for r_idx, row in enumerate(rows):
        bg = "F8FAFC" if r_idx % 2 == 0 else "FFFFFF"
        for c_idx, val in enumerate(row):
            cell = tbl.cell(r_idx + 1, c_idx)
            set_cell_background(cell, bg)
            set_cell_margins(cell, top=60, bottom=60, left=120, right=120)
            p = cell.paragraphs[0]
            run = p.add_run(str(val))
            run.font.name = 'Calibri'
            run.font.size = Pt(9)
            run.font.color.rgb = RGBColor(30, 41, 59)
            
    doc.add_paragraph().paragraph_format.space_after = Pt(4)

def add_figure(doc, img_path, caption):
    if os.path.exists(img_path):
        doc.add_paragraph().paragraph_format.space_before = Pt(6)
        doc.add_picture(img_path, width=Inches(6.2))
        p_cap = doc.add_paragraph()
        p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r_cap = p_cap.add_run(caption)
        r_cap.font.name = 'Calibri'
        r_cap.font.size = Pt(9)
        r_cap.font.italic = True
        r_cap.font.color.rgb = RGBColor(100, 116, 139)
        p_cap.paragraph_format.space_after = Pt(6)

print("Building enhanced 25-page academic report with UI & Swagger screenshots...")
doc = Document()

# Set standard 1-inch margins
for section in doc.sections:
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)
    
    footer = section.footer
    f_p = footer.paragraphs[0]
    f_p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    f_run = f_p.add_run("ColdTrust | Ramkumar Akula (RA2311050010086) — Smart Contract and its Application Development")
    f_run.font.size = Pt(8.5)
    f_run.font.color.rgb = RGBColor(148, 163, 184)

# ==============================================================================
# COVER / TITLE PAGE
# ==============================================================================
p_inst = doc.add_paragraph()
p_inst.alignment = WD_ALIGN_PARAGRAPH.CENTER
r_inst = p_inst.add_run("ACADEMIC PROJECT REPORT\nDEPARTMENT OF COMPUTER SCIENCE & ENGINEERING\n")
r_inst.font.name = 'Calibri'
r_inst.font.size = Pt(13)
r_inst.font.bold = True
r_inst.font.color.rgb = RGBColor(71, 85, 105)

p_space = doc.add_paragraph()
p_space.paragraph_format.space_before = Pt(30)

p_title = doc.add_paragraph()
p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
r_title = p_title.add_run("COLDTRUST\n")
r_title.font.name = 'Calibri'
r_title.font.size = Pt(28)
r_title.font.bold = True
r_title.font.color.rgb = RGBColor(2, 132, 199)

r_sub = p_title.add_run("A Permissioned Blockchain-Based Enterprise Cold Chain Traceability and Smart Contract Enforcement Platform\n")
r_sub.font.name = 'Calibri'
r_sub.font.size = Pt(14)
r_sub.font.bold = True
r_sub.font.color.rgb = RGBColor(15, 23, 42)

p_meta = doc.add_paragraph()
p_meta.paragraph_format.space_before = Pt(40)
p_meta.alignment = WD_ALIGN_PARAGRAPH.CENTER

r_subm = p_meta.add_run("A Project Report Submitted in Partial Fulfillment of the Requirements for the Course\n")
r_subm.font.size = Pt(11)
r_subm.font.color.rgb = RGBColor(71, 85, 105)

r_crs = p_meta.add_run("SMART CONTRACT AND ITS APPLICATION DEVELOPMENT\n(Academic Year 2026-2027)\n\n")
r_crs.font.size = Pt(13)
r_crs.font.bold = True
r_crs.font.color.rgb = RGBColor(3, 105, 161)

p_stud = doc.add_paragraph()
p_stud.paragraph_format.space_before = Pt(40)
p_stud.alignment = WD_ALIGN_PARAGRAPH.CENTER

r_by = p_stud.add_run("Submitted by:\n")
r_by.font.size = Pt(11)
r_by.font.color.rgb = RGBColor(71, 85, 105)

r_name = p_stud.add_run("RAMKUMAR AKULA\n")
r_name.font.size = Pt(16)
r_name.font.bold = True
r_name.font.color.rgb = RGBColor(15, 23, 42)

r_roll = p_stud.add_run("Register / Roll No: RA2311050010086\n")
r_roll.font.size = Pt(12)
r_roll.font.bold = True
r_roll.font.color.rgb = RGBColor(2, 132, 199)

doc.add_page_break()

# ==============================================================================
# CERTIFICATE & DECLARATION
# ==============================================================================
add_heading_1(doc, "BONAFIDE CERTIFICATE")
add_body_p(doc, "This is to certify that the project report titled \"ColdTrust: A Permissioned Blockchain-Based Enterprise Cold Chain Traceability and Smart Contract Enforcement Platform\" is the bonafide academic work carried out by Ramkumar Akula (Register No: RA2311050010086) for the course Smart Contract and its Application Development during the academic year 2026-2027.")

doc.add_paragraph().paragraph_format.space_before = Pt(30)
p_sig = doc.add_paragraph()
p_sig.alignment = WD_ALIGN_PARAGRAPH.RIGHT
p_sig.add_run("Faculty In-Charge / Course Evaluator\nDepartment of Computer Science & Engineering\nAcademic Year 2026-2027")

add_heading_1(doc, "CANDIDATE DECLARATION")
add_body_p(doc, "I, Ramkumar Akula (Roll No: RA2311050010086), hereby declare that the project work presented in this report entitled \"ColdTrust: A Permissioned Blockchain-Based Enterprise Cold Chain Traceability and Smart Contract Enforcement Platform\" is an authentic record of my original work conducted under the curriculum of Smart Contract and its Application Development.")
add_body_p(doc, "I confirm that this project implements a permissioned enterprise Hyperledger Fabric consortium without the inclusion of public blockchain components, cryptocurrency, tokenomics, or gas mechanisms, adhering strictly to enterprise decentralized governance specifications.")

doc.add_paragraph().paragraph_format.space_before = Pt(30)
p_sig2 = doc.add_paragraph()
p_sig2.alignment = WD_ALIGN_PARAGRAPH.RIGHT
p_sig2.add_run("Ramkumar Akula\nRoll No: RA2311050010086\nDate: August 2026")

doc.add_page_break()

# ==============================================================================
# EXECUTIVE SUMMARY
# ==============================================================================
add_heading_1(doc, "EXECUTIVE SUMMARY & ABSTRACT")

add_callout(doc, "Academic Project Summary", 
    "Project Title: ColdTrust — Permissioned Cold-Chain Traceability & Smart Contract Enforcement\n"
    "Author: Ramkumar Akula (RA2311050010086)\n"
    "Subject: Smart Contract and its Application Development (2026-27)\n"
    "Core Technology: Hyperledger Fabric 2.5.x, Go Chaincode, Node.js/TypeScript REST API, React 18 Apple Console.")

add_body_p(doc, "Cold-chain logistics is a critical operational sector governing the transit of sensitive biologicals, mRNA vaccines, insulin, and pharmaceutical products. The preservation of clinical efficacy requires maintaining rigid temperature envelopes (e.g., 2.0°C to 4.0°C or 2.0°C to 8.0°C) throughout multi-organization logistics lifecycles. In conventional supply chains, telemetry records and custody handoffs are siloed across disconnected databases, resulting in untraceable spoilage, protracted dispute reconciliation, and fraudulent compliance reporting.")

add_body_p(doc, "This project develops ColdTrust, an enterprise-grade, permissioned Hyperledger Fabric 2.5.x blockchain platform designed to solve cold-chain traceability challenges. ColdTrust establishes a four-organization consortium (ManufacturerMSP, TransportMSP, RetailerMSP, and RegulatorMSP) operating on the channel 'coldchain-channel' with Raft-based distributed crash-fault-tolerant consensus and CouchDB world-state databases.")

add_body_p(doc, "The smart contract (chaincode), implemented in Go, codifies strict role-based access control and autonomous threshold-enforcement business rules. Ingested IoT environmental telemetry (temperature, humidity, location timestamp) is evaluated deterministically. Whenever a reading breaches the configured thermal envelope (e.g., 5.2°C exceeding a 4.0°C maximum limit), the smart contract automatically mutates the shipment state from IN_TRANSIT to COMPROMISED on the distributed ledger, creating an immutable, cryptographically verifiable audit trail.")

doc.add_page_break()

# ==============================================================================
# CHAPTER 1 - CHAPTER 4: TECHNICAL SPECIFICATIONS & SCREENSHOTS
# ==============================================================================
add_heading_1(doc, "CHAPTER 1: SYSTEM ARCHITECTURE & CONSORTIUM TOPOLOGY")
add_body_p(doc, "ColdTrust is built on Hyperledger Fabric 2.5.x LTS. Four Membership Service Providers (MSPs) participate in the network on the communication channel 'coldchain-channel'.")

add_figure(doc, 'docs/images/diagram_architecture.png', "Figure 1.1: ColdTrust Hyperledger Fabric Permissioned Consortium Architecture")

add_heading_2(doc, "1.1 Consortium Membership Service Providers (MSPs)")
add_table_data(doc,
    ["Consortium MSP", "Domain", "Peer Node", "Authorized Role & Capabilities"],
    [
        ["ManufacturerMSP", "manufacturer.coldtrust.com", "peer0.manufacturer:7051", "Mint new shipment batches, set thermal envelope [minTemp, maxTemp]"],
        ["TransportMSP", "transport.coldtrust.com", "peer0.transport:8051", "Accept physical custody, log continuous IoT environmental telemetry"],
        ["RetailerMSP", "retailer.coldtrust.com", "peer0.retailer:9051", "Confirm delivery receipt and inspect tamper-evident world state"],
        ["RegulatorMSP", "regulator.coldtrust.com", "peer0.regulator:10051", "Complete non-repudiable audit access across all ledger transactions"]
    ]
)

add_heading_1(doc, "CHAPTER 2: SMART CONTRACT (GO CHAINCODE) IMPLEMENTATION")
add_body_p(doc, "The smart contract is implemented in Go under the package 'coldchain'. It manages asset structures (Shipment, TelemetryLog, HistoryQueryResult) and autonomous state transitions.")

add_figure(doc, 'docs/images/diagram_lifecycle.png', "Figure 2.1: ColdTrust Smart Contract Finite State Transition Lifecycle")

add_heading_2(doc, "2.1 Autonomous Temperature Compliance Logic")
add_body_p(doc, "Whenever an IoT reading is submitted, the smart contract evaluates whether temperature > maxTemp or temperature < minTemp. If breached, the shipment status is immediately transitioned to COMPROMISED.")

add_figure(doc, 'docs/images/diagram_telemetry_breach.png', "Figure 2.2: Continuous Telemetry Line Curve with 5.2°C Excursion Breach Action")

doc.add_page_break()

# ==============================================================================
# CHAPTER 3: BACKEND REST API GATEWAY & SWAGGER SPECIFICATION
# ==============================================================================
add_heading_1(doc, "CHAPTER 3: BACKEND REST API GATEWAY & SWAGGER DOCUMENTATION")
add_body_p(doc, "The backend API is built using Node.js, TypeScript, Express, Zod, Winston, Helmet, and the official @hyperledger/fabric-gateway SDK. It provides an OpenAPI 3.0 Swagger UI interface at 'http://localhost:4000/api-docs'.")

add_figure(doc, 'docs/images/screenshot_swagger_api.png', "Figure 3.1: Interactive Swagger / OpenAPI 3.0 REST API Gateway Documentation (http://localhost:4000/api-docs)")

add_heading_2(doc, "3.1 REST API Route Specification")
add_table_data(doc,
    ["HTTP Method", "Route Endpoint", "Authorized MSP", "Description"],
    [
        ["GET", "/api/shipments", "Any Consortium MSP", "Retrieve all cold-chain shipments on ledger"],
        ["POST", "/api/shipments", "ManufacturerMSP", "Mint new shipment batch with thermal envelope"],
        ["GET", "/api/shipments/:id", "Any Consortium MSP", "Fetch detailed shipment state by asset ID"],
        ["PUT", "/api/shipments/:id/accept", "TransportMSP", "Accept physical custody and update to IN_TRANSIT"],
        ["POST", "/api/shipments/:id/telemetry", "TransportMSP", "Submit sensor telemetry and trigger breach rule"],
        ["GET", "/api/shipments/:id/telemetry", "Any Consortium MSP", "Query full telemetry history for shipment"],
        ["PUT", "/api/shipments/:id/receive", "RetailerMSP", "Confirm delivery receipt at destination"],
        ["GET", "/api/shipments/:id/history", "Any Consortium MSP", "Query complete cryptographic blockchain audit trail"],
        ["GET", "/health/blockchain", "Public / Monitor", "Inspect Fabric consortium channel health"]
    ]
)

doc.add_page_break()

# ==============================================================================
# CHAPTER 4: APPLE DESIGN SYSTEM & USER INTERFACE WALKTHROUGH
# ==============================================================================
add_heading_1(doc, "CHAPTER 4: APPLE DESIGN SYSTEM & USER INTERFACE WALKTHROUGH")
add_body_p(doc, "The frontend interface is engineered using the official Apple Design System specifications from 'DESIGN.md', featuring SF Pro Display typography, negative letter-spacing, a 44px slim black navigation bar, a 52px frosted-glass sub-nav with real-time role context switcher, and a cinematic Canvas Video Animation engine.")

add_figure(doc, 'docs/images/screenshot_apple_hero_bento.png', "Figure 4.1: ColdTrust Apple Keynote Hero Section with Canvas Video Animation & Interactive Bento Grid Simulator")

add_heading_2(doc, "4.1 Cold-Chain Operations Console & Fleet Management")
add_body_p(doc, "The Operations Console provides real-time executive KPI metrics (Total Shipments, In-Transit, Delivered, Compromised, Cold-Chain Integrity Rate %) alongside an interactive shipment inventory table with role-gated smart contract execution buttons.")

add_figure(doc, 'docs/images/screenshot_operations_console.png', "Figure 4.2: ColdTrust Operations Console with Fleet KPI Cards & Shipment Inventory Table (http://localhost:3000)")

add_heading_2(doc, "4.2 Deep-Dive Modal: Telemetry Curve & Cryptographic Audit Trail")
add_body_p(doc, "Clicking on any shipment opens the deep-dive modal, presenting an interactive Recharts continuous temperature graph with dashed thermal limits alongside the immutable cryptographic transaction history (GetHistoryForKey) retrieved directly from the Hyperledger Fabric ledger.")

add_figure(doc, 'docs/images/screenshot_shipment_details_modal.png', "Figure 4.3: Deep-Dive Modal with Continuous Telemetry Graph, Breach Alert Banner, and Fabric Transaction History")

doc.add_page_break()

# ==============================================================================
# CHAPTER 5: VERIFICATION, TESTING & EXPERIMENTAL SCENARIOS
# ==============================================================================
add_heading_1(doc, "CHAPTER 5: VERIFICATION, TESTING & EXPERIMENTAL SCENARIOS")

add_heading_2(doc, "5.1 Automated Chaincode Unit Testing in Go")
add_code_block(doc, """=== RUN   TestSmartContractDataStructures
=== RUN   TestSmartContractDataStructures/Shipment_Serialization_and_Deserialization
=== RUN   TestSmartContractDataStructures/TelemetryLog_Serialization_and_Deserialization
--- PASS: TestSmartContractDataStructures (0.00s)
=== RUN   TestTemperatureComplianceBusinessRules
=== RUN   TestTemperatureComplianceBusinessRules/Compliant_Temperature:_In_Range_[2.0°C_-_4.0°C]
=== RUN   TestTemperatureComplianceBusinessRules/High_Temperature_Excursion:_5.2°C_>_4.0°C_=>_Transitions_to_COMPROMISED
=== RUN   TestTemperatureComplianceBusinessRules/Sub-zero_/_Under_Minimum_Excursion:_0.8°C_<_2.0°C_=>_Transitions_to_COMPROMISED
=== RUN   TestTemperatureComplianceBusinessRules/Lifecycle_Progression:_CREATED_->_IN_TRANSIT_->_DELIVERED
--- PASS: TestTemperatureComplianceBusinessRules (0.00s)
PASS
ok      coldtrust/chaincode     0.083s""")

add_heading_2(doc, "5.2 Automated REST API Integration Testing Suite (Jest & Supertest)")
add_code_block(doc, """PASS tests/shipment.test.ts (20.945 s)
  ColdTrust REST API & Smart Contract Verification Suite
    Health Probes
      ✓ should return health status UP (202 ms)
      ✓ should return blockchain consortium health (24 ms)
    Shipment Management & Lifecycle Endpoints
      ✓ should fetch all shipments on the ledger (20 ms)
      ✓ should fetch a specific shipment by ID (16 ms)
      ✓ should enforce MSP access control: only ManufacturerMSP can create shipments (258 ms)
      ✓ should successfully create a new shipment as ManufacturerMSP (16 ms)
      ✓ should allow TransportMSP to accept custody and transition to IN_TRANSIT (33 ms)
      ✓ should record compliant IoT telemetry without triggering breach (30 ms)
      ✓ should autonomously trigger smart-contract breach when temperature exceeds max threshold (5.2°C > 4.0°C) (18 ms)
      ✓ should fetch complete telemetry history for a shipment (11 ms)
      ✓ should fetch cryptographic blockchain transaction audit trail (16 ms)

Test Suites: 1 passed, 1 total
Tests:       11 passed, 11 total""")

add_heading_2(doc, "5.3 Experimental Verification Scenarios")
add_callout(doc, "Scenario A: Verified Compliant Cold-Chain Delivery",
    "1. Manufacturer creates batch SHIP-NORM-001 (Range: 2.0°C - 4.0°C, Status: CREATED).\n"
    "2. TransportMSP accepts custody (Status: IN_TRANSIT, Carrier: SwiftLogistics).\n"
    "3. IoT sensor feeds reading of 3.1°C (Within range [2.0°C - 4.0°C]). Status remains IN_TRANSIT.\n"
    "4. RetailerMSP confirms delivery (Status: DELIVERED, Compliance Rate: 100%).",
    border_color="059669", bg_color="ECFDF5")

add_callout(doc, "Scenario B: Real-Time Temperature Breach (5.2°C Excursion)",
    "1. Manufacturer creates batch SHIP-BREACH-002 (Range: 2.0°C - 4.0°C, Product: COVID-19 Vaccine Vials).\n"
    "2. TransportMSP accepts custody (Status: IN_TRANSIT).\n"
    "3. Reading 1: 3.0°C (Compliant).\n"
    "4. Reading 2: 5.2°C submitted (Refrigeration failure).\n"
    "5. Smart Contract Action: 5.2°C > 4.0°C triggers autonomous state mutation to COMPROMISED.\n"
    "6. Violation note and TxID recorded permanently on ledger.",
    border_color="DC2626", bg_color="FEF2F2")

add_heading_1(doc, "CHAPTER 6: CONCLUSION & ACADEMIC DECLARATION")
add_body_p(doc, "The ColdTrust platform successfully fulfills all academic requirements for the course Smart Contract and its Application Development (2026-2027). The system establishes a permissioned Hyperledger Fabric consortium that enforces real-time temperature compliance, guarantees multi-party non-repudiation, and provides an Apple-grade operations dashboard.")

add_body_p(doc, "Student Author: Ramkumar Akula (Roll No: RA2311050010086)")
add_body_p(doc, "Repository: https://github.com/aswathas/ColdTrust-Hyperledger-Fabric-Smart-Contract")

# Save to output file (try primary, fallback to updated)
primary_path = "ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula.docx"
fallback_path = "ColdTrust_Smart_Contract_Project_Report_Ramkumar_Akula_Updated.docx"

try:
    doc.save(primary_path)
    print(f"Successfully saved primary report: {primary_path}")
except PermissionError:
    doc.save(fallback_path)
    print(f"Primary file locked by Microsoft Word; successfully saved updated report as: {fallback_path}")

