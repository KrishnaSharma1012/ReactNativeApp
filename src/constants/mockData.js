export const MOCK_PATIENT = {
  id: 'PAT-2024-001',
  name: 'Arjun Sharma',
  age: 42,
  dob: '15 March 1982',
  bloodGroup: 'B+',
  abhaId: 'ABHA-7823-4512-9901',
  phone: '+91 98765 43210',
  emergencyContact: {
    name: 'Priya Sharma',
    relation: 'Spouse',
    phone: '+91 98765 00001',
  },
  avatar: 'AS',
};

export const MOCK_CONDITIONS = [
  { id: 1, name: 'Type 2 Diabetes', since: '2021', severity: 'moderate', icon: '🩸' },
  { id: 2, name: 'Hypertension', since: '2019', severity: 'moderate', icon: '❤️' },
  { id: 3, name: 'Asthma', since: '2015', severity: 'mild', icon: '🫁' },
];

export const MOCK_ALLERGIES = [
  { id: 1, name: 'Penicillin', type: 'Drug', severity: 'critical', reaction: 'Anaphylaxis' },
  { id: 2, name: 'Sulfa Drugs', type: 'Drug', severity: 'critical', reaction: 'Severe Rash' },
  { id: 3, name: 'Dust Mites', type: 'Environmental', severity: 'moderate', reaction: 'Asthma Trigger' },
  { id: 4, name: 'Shellfish', type: 'Food', severity: 'moderate', reaction: 'Urticaria' },
];

export const MOCK_MEDICATIONS = [
  { id: 1, name: 'Metformin', dose: '500mg', frequency: 'Twice daily', for: 'Diabetes' },
  { id: 2, name: 'Amlodipine', dose: '5mg', frequency: 'Once daily', for: 'Hypertension' },
  { id: 3, name: 'Salbutamol Inhaler', dose: '100mcg', frequency: 'As needed', for: 'Asthma' },
  { id: 4, name: 'Aspirin', dose: '75mg', frequency: 'Once daily', for: 'Cardiac Protection' },
];

export const MOCK_ALERTS = [
  {
    id: 1,
    type: 'critical',
    title: '⚠️ Drug Allergy Alert',
    message: 'Patient is ALLERGIC to Penicillin — DO NOT administer any penicillin-based antibiotics.',
  },
  {
    id: 2,
    type: 'critical',
    title: '⚠️ Drug Allergy Alert',
    message: 'Avoid Sulfonamides (Sulfa Drugs) — risk of severe cutaneous adverse reaction.',
  },
  {
    id: 3,
    type: 'warning',
    title: '🔄 Drug Interaction Warning',
    message: 'Aspirin + Amlodipine: Monitor BP closely. Possible enhanced hypotensive effect.',
  },
  {
    id: 4,
    type: 'info',
    title: '📋 Chronic Condition',
    message: 'Patient has Type 2 Diabetes. Check blood glucose before any surgical procedure.',
  },
];

export const MOCK_TIMELINE = [
  {
    id: 1,
    year: '2015',
    event: 'Asthma Diagnosed',
    hospital: 'Apollo Hospital, Delhi',
    type: 'diagnosis',
    details: 'Mild intermittent asthma. Prescribed Salbutamol inhaler.',
  },
  {
    id: 2,
    year: '2019',
    event: 'Hypertension Diagnosed',
    hospital: 'Max Healthcare, Delhi',
    type: 'diagnosis',
    details: 'Stage 1 hypertension. Started on Amlodipine 5mg.',
  },
  {
    id: 3,
    year: '2020',
    event: 'Penicillin Allergy Confirmed',
    hospital: 'AIIMS, Delhi',
    type: 'allergy',
    details: 'Anaphylactic reaction after Amoxicillin. Allergy confirmed via skin test.',
  },
  {
    id: 4,
    year: '2021',
    event: 'Type 2 Diabetes Diagnosed',
    hospital: 'Fortis Hospital, Delhi',
    type: 'diagnosis',
    details: 'HbA1c: 7.8%. Started on Metformin 500mg twice daily.',
  },
  {
    id: 5,
    year: '2023',
    event: 'Cardiac Review',
    hospital: 'Max Healthcare, Delhi',
    type: 'checkup',
    details: 'Routine cardiac checkup. ECG normal. Added Aspirin 75mg for cardiac protection.',
  },
  {
    id: 6,
    year: '2024',
    event: 'Annual Health Checkup',
    hospital: 'Apollo Hospital, Delhi',
    type: 'checkup',
    details: 'HbA1c improved to 6.9%. BP controlled. All vitals stable.',
  },
];

export const MOCK_REPORTS = [
  {
    id: 'RPT001',
    name: 'Annual Blood Work 2024',
    date: '12 Jan 2024',
    type: 'Lab Report',
    hospital: 'Apollo Hospital',
    processed: true,
    findings: 'HbA1c: 6.9%, Cholesterol: 185mg/dL, BP: 128/82',
  },
  {
    id: 'RPT002',
    name: 'Chest X-Ray & Spirometry',
    date: '05 Mar 2023',
    type: 'Radiology',
    hospital: 'Max Healthcare',
    processed: true,
    findings: 'Mild airway obstruction. FEV1/FVC ratio: 0.72',
  },
  {
    id: 'RPT003',
    name: 'Cardiac ECG Report',
    date: '20 Jun 2023',
    type: 'Cardiology',
    hospital: 'Fortis Hospital',
    processed: true,
    findings: 'Normal sinus rhythm. No ST changes detected.',
  },
];

export const AI_SUMMARY = {
  generatedAt: '10 Apr 2024, 09:41 AM',
  confidence: 94,
  overview:
    '42-year-old male with Type 2 Diabetes (controlled), Hypertension (controlled), and mild Asthma. CRITICAL: Penicillin & Sulfa drug allergies. Currently on 4 medications. Last full checkup Jan 2024 — all vitals stable.',
};