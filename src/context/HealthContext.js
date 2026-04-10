import React, { createContext, useContext, useState } from 'react';
import {
  MOCK_PATIENT,
  MOCK_CONDITIONS,
  MOCK_ALLERGIES,
  MOCK_MEDICATIONS,
  MOCK_ALERTS,
  MOCK_TIMELINE,
  MOCK_REPORTS,
  AI_SUMMARY,
} from '../constants/mockData';

const HealthContext = createContext(null);

export const HealthProvider = ({ children }) => {
  const [patient, setPatient] = useState(MOCK_PATIENT);
  const [conditions, setConditions] = useState(MOCK_CONDITIONS);
  const [allergies, setAllergies] = useState(MOCK_ALLERGIES);
  const [medications, setMedications] = useState(MOCK_MEDICATIONS);
  const [alerts, setAlerts] = useState(MOCK_ALERTS);
  const [timeline, setTimeline] = useState(MOCK_TIMELINE);
  const [reports, setReports] = useState(MOCK_REPORTS);
  const [aiSummary, setAiSummary] = useState(AI_SUMMARY);
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const activateEmergency = () => setEmergencyMode(true);
  const deactivateEmergency = () => setEmergencyMode(false);

  const addReport = (report) => {
    setReports((prev) => [report, ...prev]);
  };

  const value = {
    patient,
    conditions,
    allergies,
    medications,
    alerts,
    timeline,
    reports,
    aiSummary,
    emergencyMode,
    isProcessing,
    setIsProcessing,
    activateEmergency,
    deactivateEmergency,
    addReport,
    setPatient,
  };

  return <HealthContext.Provider value={value}>{children}</HealthContext.Provider>;
};

export const useHealth = () => {
  const context = useContext(HealthContext);
  if (!context) throw new Error('useHealth must be used within HealthProvider');
  return context;
};