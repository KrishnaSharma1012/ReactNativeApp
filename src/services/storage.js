// src/services/storage.js
// Local persistent storage service using AsyncStorage.
// Manages patient profiles, health summaries, and app settings.

import AsyncStorage from '@react-native-async-storage/async-storage';

// ─── Storage Keys ─────────────────────────────────────────────────────────────

const KEYS = {
  PATIENT_PROFILE:  'health_patient_profile',
  HEALTH_SUMMARY:   'health_summary_data',
  REPORTS:          'health_reports_list',
  EMERGENCY_DATA:   'health_emergency_data',
  SETTINGS:         'health_app_settings',
  LAST_UPDATED:     'health_last_updated',
};

// ─── Generic Helpers ──────────────────────────────────────────────────────────

const saveItem = async (key, value) => {
  try {
    const json = JSON.stringify(value);
    await AsyncStorage.setItem(key, json);
    return true;
  } catch (err) {
    console.error(`[Storage] Failed to save ${key}:`, err);
    return false;
  }
};

const getItem = async (key) => {
  try {
    const json = await AsyncStorage.getItem(key);
    return json ? JSON.parse(json) : null;
  } catch (err) {
    console.error(`[Storage] Failed to get ${key}:`, err);
    return null;
  }
};

const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (err) {
    console.error(`[Storage] Failed to remove ${key}:`, err);
    return false;
  }
};

// ─── Patient Profile ──────────────────────────────────────────────────────────

/**
 * Saves patient profile data.
 * @param {Object} profile - { name, age, bloodGroup, emergencyContact, ... }
 */
export const savePatientProfile = (profile) =>
  saveItem(KEYS.PATIENT_PROFILE, { ...profile, updatedAt: new Date().toISOString() });

/** Returns the stored patient profile, or null. */
export const getPatientProfile = () => getItem(KEYS.PATIENT_PROFILE);

/** Deletes the patient profile. */
export const clearPatientProfile = () => removeItem(KEYS.PATIENT_PROFILE);

// ─── Health Summary ───────────────────────────────────────────────────────────

/**
 * Saves the AI-generated health summary object.
 * @param {Object} summary - Output from api.analyzeMedicalReport()
 */
export const saveHealthSummary = async (summary) => {
  const timestamped = { ...summary, savedAt: new Date().toISOString() };
  await saveItem(KEYS.HEALTH_SUMMARY, timestamped);
  await saveItem(KEYS.LAST_UPDATED, new Date().toISOString());
  return timestamped;
};

/** Returns the stored health summary, or null. */
export const getHealthSummary = () => getItem(KEYS.HEALTH_SUMMARY);

/** Deletes the stored health summary. */
export const clearHealthSummary = () => removeItem(KEYS.HEALTH_SUMMARY);

// ─── Reports List ─────────────────────────────────────────────────────────────

/**
 * Adds a new uploaded report to the reports list.
 * @param {Object} report - { id, name, uri, uploadedAt, type, processed }
 */
export const addReport = async (report) => {
  const existing = (await getItem(KEYS.REPORTS)) || [];
  const newReport = { ...report, id: report.id || Date.now().toString() };
  const updated = [newReport, ...existing];
  await saveItem(KEYS.REPORTS, updated);
  return newReport;
};

/** Returns all stored reports in reverse-chronological order. */
export const getReports = async () => {
  const reports = await getItem(KEYS.REPORTS);
  return reports || [];
};

/**
 * Marks a report as processed with its extracted data.
 * @param {string} reportId
 * @param {Object} extractedData
 */
export const markReportProcessed = async (reportId, extractedData) => {
  const reports = await getReports();
  const updated = reports.map((r) =>
    r.id === reportId
      ? { ...r, processed: true, extractedData, processedAt: new Date().toISOString() }
      : r
  );
  return saveItem(KEYS.REPORTS, updated);
};

/**
 * Deletes a specific report by ID.
 * @param {string} reportId
 */
export const deleteReport = async (reportId) => {
  const reports = await getReports();
  const updated = reports.filter((r) => r.id !== reportId);
  return saveItem(KEYS.REPORTS, updated);
};

/** Clears all reports. */
export const clearAllReports = () => removeItem(KEYS.REPORTS);

// ─── Emergency Data ───────────────────────────────────────────────────────────

/**
 * Saves the emergency-ready data packet (minimal, fast-access).
 * This is what's shown in Emergency Mode without login.
 * @param {Object} emergencyData
 */
export const saveEmergencyData = (emergencyData) =>
  saveItem(KEYS.EMERGENCY_DATA, {
    ...emergencyData,
    generatedAt: new Date().toISOString(),
  });

/** Returns emergency data, or null. */
export const getEmergencyData = () => getItem(KEYS.EMERGENCY_DATA);

/** Clears emergency data. */
export const clearEmergencyData = () => removeItem(KEYS.EMERGENCY_DATA);

// ─── App Settings ─────────────────────────────────────────────────────────────

const DEFAULT_SETTINGS = {
  emergencyModeEnabled: true,
  notificationsEnabled: true,
  biometricEnabled: false,
  theme: 'light',
  language: 'en',
};

/** Returns current app settings (with defaults for missing keys). */
export const getSettings = async () => {
  const stored = await getItem(KEYS.SETTINGS);
  return { ...DEFAULT_SETTINGS, ...stored };
};

/**
 * Updates specific settings fields (partial update).
 * @param {Object} updates - Fields to update
 */
export const updateSettings = async (updates) => {
  const current = await getSettings();
  return saveItem(KEYS.SETTINGS, { ...current, ...updates });
};

/** Resets settings to defaults. */
export const resetSettings = () => saveItem(KEYS.SETTINGS, DEFAULT_SETTINGS);

// ─── Utilities ────────────────────────────────────────────────────────────────

/** Returns the timestamp of the last health summary update. */
export const getLastUpdated = () => getItem(KEYS.LAST_UPDATED);

/**
 * Clears ALL app data (use for logout or reset).
 * @returns {Promise<boolean>}
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove(Object.values(KEYS));
    return true;
  } catch (err) {
    console.error('[Storage] Failed to clear all data:', err);
    return false;
  }
};

/**
 * Returns a debug snapshot of all stored keys and their sizes.
 */
export const debugStorageSnapshot = async () => {
  const snapshot = {};
  for (const [label, key] of Object.entries(KEYS)) {
    const raw = await AsyncStorage.getItem(key);
    snapshot[label] = raw ? `${(raw.length / 1024).toFixed(2)} KB` : 'empty';
  }
  return snapshot;
};

export default {
  savePatientProfile,
  getPatientProfile,
  clearPatientProfile,
  saveHealthSummary,
  getHealthSummary,
  clearHealthSummary,
  addReport,
  getReports,
  markReportProcessed,
  deleteReport,
  clearAllReports,
  saveEmergencyData,
  getEmergencyData,
  clearEmergencyData,
  getSettings,
  updateSettings,
  resetSettings,
  getLastUpdated,
  clearAllData,
  debugStorageSnapshot,
};