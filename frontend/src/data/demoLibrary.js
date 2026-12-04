export const LEGAL_SCENARIOS = [
  { id: 'LX-01', filename: '01_Mutual_NDA.pdf', category: 'Confidentiality', title: 'Mutual Non-Disclosure Agreement', text: 'MUTUAL NDA: Acme Labs and Meridian Tech agree to 3-year mutual confidentiality, $50,000 liability cap, 30-day termination notice, Mumbai arbitration.' },
  { id: 'LX-02', filename: '02_Unilateral_NDA.pdf', category: 'Confidentiality', title: 'Unilateral Non-Disclosure Agreement', text: 'UNILATERAL NDA: Recipient shall not disclose Disclosing Party trade secrets, source code, or pricing for 5 years; injunctive relief permitted.' },
  { id: 'LX-03', filename: '03_Employment_Agreement.pdf', category: 'Employment', title: 'Senior Engineer Employment Agreement', text: 'EMPLOYMENT AGREEMENT: Base compensation INR 24,00,000 per annum, 60-day notice period, IP assignment of work product, 12-month non-solicitation.' },
  { id: 'LX-04', filename: '04_Internship_Agreement.pdf', category: 'Employment', title: 'Software Engineering Internship Offer', text: 'INTERNSHIP AGREEMENT: 6-month paid internship at Rs 35,000 monthly stipend, mentor evaluation, confidentiality survival for 2 years.' },
  { id: 'LX-05', filename: '05_Consultancy_Agreement.pdf', category: 'Services', title: 'Independent Technical Consultancy', text: 'CONSULTANCY AGREEMENT: Monthly retainer $4,500 net-15, deliverable acceptance within 10 business days, independent contractor status.' },
  { id: 'LX-06', filename: '06_Master_Service_Agreement.pdf', category: 'Services', title: 'Master Service Agreement (MSA)', text: 'SERVICE AGREEMENT: 99.5% uptime SLA, quarterly invoicing net-30, liability capped at 12 months fees paid, governing law Pune.' },
  { id: 'LX-07', filename: '07_Software_Dev_Agreement.pdf', category: 'Technology', title: 'Custom Software Development Contract', text: 'SOFTWARE DEVELOPMENT: Milestone-based payment $25,000 across 4 sprints, source code escrow, 90-day defect warranty period.' },
  { id: 'LX-08', filename: '08_Software_License_EULA.pdf', category: 'Technology', title: 'Enterprise Software License Agreement', text: 'LICENSE AGREEMENT: Non-exclusive, non-transferable annual seat license for 100 users, reverse engineering prohibited, audit right.' },
  { id: 'LX-09', filename: '09_Vendor_Supply_Agreement.pdf', category: 'Commercial', title: 'Hardware Vendor Supply Agreement', text: 'VENDOR AGREEMENT: Delivery within 14 days of PO, 1.5% weekly liquidated damages for late shipment, 1-year hardware replacement warranty.' },
  { id: 'LX-10', filename: '10_Asset_Purchase_Agreement.pdf', category: 'Commercial', title: 'Equipment Purchase Agreement', text: 'PURCHASE AGREEMENT: Total purchase price $82,000, title transfers upon full wire settlement, as-is warranty disclaimer except title.' },
  { id: 'LX-11', filename: '11_Commercial_Lease.pdf', category: 'Real Estate', title: 'Commercial Office Lease Agreement', text: 'LEASE AGREEMENT: 36-month commercial office term at $3,800/month, 5% annual escalation, 3-month security deposit, 90-day exit notice.' },
  { id: 'LX-12', filename: '12_Residential_Rental.pdf', category: 'Real Estate', title: 'Residential Apartment Rental Agreement', text: 'RENTAL AGREEMENT: 11-month leave and license at Rs 38,000/month, refundable Rs 1,20,000 deposit, no subletting without written consent.' },
  { id: 'LX-13', filename: '13_Employee_Confidentiality.pdf', category: 'Confidentiality', title: 'Proprietary Information & PII Policy', text: 'CONFIDENTIALITY COVENANT: Strict prohibition on exporting customer PII to personal devices, mandatory exit device wipe.' },
  { id: 'LX-14', filename: '14_Data_Processing_Addendum.pdf', category: 'Compliance', title: 'GDPR/DPDP Data Processing Addendum', text: 'DATA PROCESSING AGREEMENT: Processor acts only on documented Controller instructions, 48-hour breach notification, SCC cross-border safeguard.' },
  { id: 'LX-15', filename: '15_Strategic_Partnership.pdf', category: 'Commercial', title: 'Joint Co-Marketing Partnership Deed', text: 'PARTNERSHIP AGREEMENT: 50/50 co-branded event cost split, mutual trademark license revocable on 30 days notice, no agency.' },
  { id: 'LX-16', filename: '16_Freelancer_SOW_Contract.pdf', category: 'Services', title: 'UI/UX Freelancer Engagement', text: 'FREELANCER AGREEMENT: Fixed fee $3,200 for Figma prototype, two revision rounds included, IP transfers on final invoice settlement.' },
  { id: 'LX-17', filename: '17_Annual_Maintenance_AMC.pdf', category: 'Services', title: 'Annual Maintenance & Support Contract', text: 'MAINTENANCE AGREEMENT: 24x7 P1 response within 2 hours, preventive quarterly patching, auto-renewal unless cancelled 45 days prior.' },
  { id: 'LX-18', filename: '18_SaaS_Subscription_Order.pdf', category: 'Technology', title: 'Annual SaaS Subscription Form', text: 'SUBSCRIPTION AGREEMENT: 12-month enterprise tier $18,000/year, automatic renewal notice 30 days before expiry, SOC2 compliance.' },
  { id: 'LX-19', filename: '19_Platform_Terms_of_Service.pdf', category: 'Compliance', title: 'Web Platform Terms of Service', text: 'TERMS OF SERVICE: Acceptable use rules, DMCA takedown contact, disclaimer of consequential damages, mandatory arbitration opt-out.' },
  { id: 'LX-20', filename: '20_Privacy_Notice_Policy.pdf', category: 'Compliance', title: 'Customer Privacy Notice', text: 'PRIVACY POLICY: Collects email, telemetry, and billing tokens; 90-day retention for logs; user deletion request fulfilled within 15 days.' },
  { id: 'LX-21', filename: '21_Statement_of_Work_Phase2.pdf', category: 'Services', title: 'Phase 2 Cloud Migration SOW', text: 'STATEMENT OF WORK: Migrate 12 microservices to managed Kubernetes, $44,000 fixed fee, acceptance criteria signed by CTO.' },
  { id: 'LX-22', filename: '22_Contract_Amendment_No1.pdf', category: 'Amendments', title: 'Amendment No. 1 — Liability & Term', text: 'CONTRACT AMENDMENT: Modifies Section 8 liability cap from $50,000 to $150,000 and extends initial term from 12 to 24 months.' },
  { id: 'LX-23', filename: '23_Notice_of_Termination.pdf', category: 'Amendments', title: 'Formal Notice of Contract Termination', text: 'TERMINATION NOTICE: Exercises 30-day termination for convenience under Clause 11.2 effective December 31, 2026; final invoice due.' },
  { id: 'LX-24', filename: '24_Revised_MSA_v2.pdf', category: 'Amendments', title: 'Revised MSA v2 (Redline Pair)', text: 'REVISED SERVICE AGREEMENT v2: 99.9% uptime SLA, net-45 payment terms, liability increased to 24 months fees, Singapore arbitration.' },
  { id: 'LX-25', filename: '25_Conflicting_Clause_Audit.pdf', category: 'Amendments', title: 'Conflicting Indemnity & Governing Law Audit', text: 'CONFLICTING CLAUSES: Clause 4 specifies unlimited indemnity while Clause 9 caps total damages at $10,000; Section 12 lists conflicting venues.' },
];

export const COMPARISON_PAIRS = [
  { label: 'Pair 1: Mutual NDA (LX-01) vs Unilateral NDA (LX-02)', a: 'LX-01', b: 'LX-02' },
  { label: 'Pair 2: Original MSA (LX-06) vs Revised MSA v2 (LX-24)', a: 'LX-06', b: 'LX-24' },
  { label: 'Pair 3: Employment (LX-03) vs Consultancy (LX-05)', a: 'LX-03', b: 'LX-05' },
  { label: 'Pair 4: SaaS Subscription (LX-18) vs Amendment #1 (LX-22)', a: 'LX-18', b: 'LX-22' },
  { label: 'Pair 5: Termination Notice (LX-23) vs Conflicting Clauses (LX-25)', a: 'LX-23', b: 'LX-25' },
];

export function buildSyntheticPdfBlob(text) {
  const safe = text.replace(/[()\\]/g, ' ').slice(0, 220);
  const stream = `BT /F1 11 Tf 48 730 Td (${safe}) Tj ET`;
  const pdf = `%PDF-1.4\n1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n4 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj\n5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\nxref\n0 6\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n0000000241 00000 n \n0000000520 00000 n \ntrailer << /Size 6 /Root 1 0 R >>\nstartxref\n588\n%%EOF`;
  return new Blob([pdf], { type: 'application/pdf' });
}
