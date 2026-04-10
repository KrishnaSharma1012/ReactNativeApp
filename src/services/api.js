// src/services/api.js
// Handles all AI-powered API calls for the Emergency AI Health Summary app.
// Integrates with Claude (Anthropic) for medical report parsing & summarization.

import * as FileSystem from 'expo-file-system';

// ─── Constants ──────────────────────────────────────────────────────────────

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const CLAUDE_MODEL   = 'claude-opus-4-20250514'; // or 'claude-sonnet-4-20250514'
const MAX_TOKENS     = 2048;

// Replace with your actual key — store in .env via expo-constants in production
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || 'YOUR_API_KEY_HERE';

// ─── Helper ──────────────────────────────────────────────────────────────────

const callClaude = async (systemPrompt, userMessage) => {
  const response = await fetch(CLAUDE_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: MAX_TOKENS,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err?.error?.message || `API error ${response.status}`);
  }

  const data = await response.json();
  return data.content?.[0]?.text || '';
};

// ─── Medical Report Analysis ─────────────────────────────────────────────────

/**
 * Analyzes raw medical report text and returns structured JSON summary.
 * @param {string} reportText - Raw text extracted from uploaded PDF/report
 * @returns {Promise<Object>} Structured health summary
 */
export const analyzeMedicalReport = async (reportText) => {
  const systemPrompt = `You are an expert medical AI assistant. 
Analyze the given medical report and extract structured information.
Respond ONLY with a valid JSON object — no markdown, no explanation.
JSON structure:
{
  "patientName": string,
  "age": number | null,
  "bloodGroup": string | null,
  "conditions": [{ "name": string, "diagnosedYear": number | null, "status": "active"|"resolved" }],
  "medications": [{ "name": string, "dosage": string | null, "frequency": string | null }],
  "allergies": [string],
  "criticalAlerts": [{ "type": "allergy"|"drug_interaction"|"high_risk", "message": string }],
  "timeline": [{ "date": string, "event": string, "type": "diagnosis"|"procedure"|"medication"|"test" }],
  "summary": string,
  "emergencyNote": string
}`;

  const raw = await callClaude(systemPrompt, `Analyze this medical report:\n\n${reportText}`);

  try {
    const clean = raw.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    throw new Error('Failed to parse AI response. Please try again.');
  }
};

// ─── Emergency Summary ────────────────────────────────────────────────────────

/**
 * Generates a concise 1-page emergency summary from patient health data.
 * @param {Object} healthData - Structured health data object
 * @returns {Promise<string>} Plain-text emergency summary
 */
export const generateEmergencySummary = async (healthData) => {
  const systemPrompt = `You are an emergency room AI assistant. 
Generate a brief, critical emergency summary for a doctor who has 10 seconds to read it.
Format: plain text, bullet points for alerts. Prioritize life-threatening info first.`;

  const userMsg = `Generate emergency summary for:\n${JSON.stringify(healthData, null, 2)}`;
  return callClaude(systemPrompt, userMsg);
};

// ─── Drug Interaction Check ────────────────────────────────────────────────

/**
 * Checks for potential drug interactions in the patient's medication list.
 * @param {string[]} medications - Array of medication names
 * @returns {Promise<Object[]>} Array of interaction warnings
 */
export const checkDrugInteractions = async (medications) => {
  if (!medications || medications.length < 2) return [];

  const systemPrompt = `You are a clinical pharmacist AI.
Check for dangerous drug interactions.
Respond ONLY with a JSON array — no markdown:
[{ "drugs": [string, string], "severity": "mild"|"moderate"|"severe", "description": string }]
Return [] if no interactions found.`;

  const raw = await callClaude(systemPrompt, `Check interactions for: ${medications.join(', ')}`);

  try {
    const clean = raw.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    return [];
  }
};

// ─── Health Q&A ───────────────────────────────────────────────────────────────

/**
 * Answers a doctor/patient question based on the stored health summary.
 * @param {string} question - The question to answer
 * @param {Object} healthContext - Patient's health data for context
 * @returns {Promise<string>} AI answer
 */
export const askHealthQuestion = async (question, healthContext) => {
  const systemPrompt = `You are a knowledgeable medical AI assistant. 
Answer questions about the patient's health data clearly and concisely.
Always recommend consulting a real doctor for clinical decisions.
Keep answers under 150 words.`;

  const userMsg = `Patient context:\n${JSON.stringify(healthContext)}\n\nQuestion: ${question}`;
  return callClaude(systemPrompt, userMsg);
};

// ─── PDF Text Extraction (client-side fallback) ───────────────────────────

/**
 * Reads a local PDF or text file and returns its content as a string.
 * For production, use a server-side OCR/PDF parser.
 * @param {string} fileUri - Local URI of the file
 * @returns {Promise<string>} File content
 */
export const extractTextFromFile = async (fileUri) => {
  try {
    const content = await FileSystem.readAsStringAsync(fileUri, {
      encoding: FileSystem.EncodingType.UTF8,
    });
    return content;
  } catch (err) {
    throw new Error('Could not read file. Please ensure it is a valid text or PDF file.');
  }
};

// ─── Export all ───────────────────────────────────────────────────────────────

export default {
  analyzeMedicalReport,
  generateEmergencySummary,
  checkDrugInteractions,
  askHealthQuestion,
  extractTextFromFile,
};