// ==========================================================================
// js/data.js — Clinical Rotation & Departmental Data
// ==========================================================================

export const ROTATIONS = [
  {
    id: 'assessment',
    code: 'ROT-01',
    dept: 'Internal Medicine & Outpatient Clinics',
    title: 'Patient Assessment, Diagnosis & Management',
    summary:
      'Conducting structured history taking, comprehensive systemic physical examinations, differential formulation, and evidence-based treatment planning.',
    highlights: [
      'Comprehensive history taking and targeted systemic physical examination',
      'Formulating differential diagnoses and ordering rational diagnostic workups',
      'Daily inpatient ward rounds, vitals charting, and therapeutic monitoring',
    ],
  },
  {
    id: 'emergency',
    code: 'ROT-02',
    dept: 'Emergency Medicine & Acute Triage',
    title: 'Emergency Stabilization & Trauma Care',
    summary:
      'First-line rapid assessment and stabilization of acute medical emergencies and multi-system trauma presentations using BLS & ACLS protocols.',
    highlights: [
      'Primary and secondary trauma survey (ABCDE protocol) in acute triage',
      'Immediate 12-lead ECG and ABG interpretation for cardiopulmonary care',
      'Rapid IV access, fluid resuscitation, hemorrhage control, and airway support',
    ],
  },
  {
    id: 'procedures',
    code: 'ROT-03',
    dept: 'General Surgery & Operating Theatre',
    title: 'Minor & Major Procedural Assistance',
    summary:
      'Assisting senior surgeons in operating theatres and performing core bedside clinical procedures under strict sterile and infection-control standards.',
    highlights: [
      'First and second surgical assistance in minor and major OT procedures',
      'Aseptic wound debridement, sterile dressing, and suturing assistance',
      'Urinary catheterization, NG tube insertion, venipuncture, and cannulation',
    ],
  },
  {
    id: 'documentation',
    code: 'ROT-04',
    dept: 'Health Informatics & Ward Governance',
    title: 'Medical Records & Clinical Documentation',
    summary:
      'Maintaining meticulous, medico-legally sound clinical notes, admission workups, operative records, and structured discharge summaries.',
    highlights: [
      'Structured SOAP progress charting and Electronic Medical Records (EMR)',
      'Accurate medication reconciliation, investigation logs, and referral notes',
      'Strict adherence to Good Clinical Practice (GCP) and patient confidentiality',
    ],
  },
  {
    id: 'counseling',
    code: 'ROT-05',
    dept: 'Community & Bedside Communication',
    title: 'Patient Counseling & Health Education',
    summary:
      'Empowering patients and families through empathetic, jargon-free counseling across Nepali, English, and Hindi.',
    highlights: [
      'Informed consent discussions and pre/post-procedural patient guidance',
      'Chronic disease lifestyle counseling, medication adherence, and follow-up',
      'Preventive health education and compassionate family communication',
    ],
  },
];
