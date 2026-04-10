import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { useHealth } from '../context/HealthContext';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../constants/theme';

const AI_STEPS = [
  { id: 1, label: 'Uploading PDF...', icon: 'cloud-upload' },
  { id: 2, label: 'Running OCR extraction...', icon: 'scan' },
  { id: 3, label: 'NLP: identifying conditions...', icon: 'flask' },
  { id: 4, label: 'Building health profile...', icon: 'person-circle' },
  { id: 5, label: 'Generating AI summary...', icon: 'sparkles' },
];

export default function UploadScreen() {
  const { reports, addReport } = useHealth();
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: 'application/pdf' });
      if (!result.canceled && result.assets?.length > 0) {
        setSelectedFile(result.assets[0]);
        setDone(false);
      }
    } catch (e) {
      console.log('Picker error', e);
    }
  };

  const processReport = async () => {
    if (!selectedFile) return;
    setProcessing(true);
    setCurrentStep(0);
    for (let i = 0; i < AI_STEPS.length; i++) {
      setCurrentStep(i);
      await new Promise((r) => setTimeout(r, 900));
    }
    addReport({
      id: `RPT${Date.now()}`,
      name: selectedFile.name,
      date: new Date().toLocaleDateString('en-IN'),
      type: 'Lab Report',
      hospital: 'Uploaded',
      processed: true,
      findings: 'AI extraction complete. Review in Summary tab.',
    });
    setProcessing(false);
    setDone(true);
    setSelectedFile(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: SPACING.md, paddingBottom: 40 }}>
        <Text style={styles.title}>Upload Medical Reports</Text>
        <Text style={styles.subtitle}>AI will extract key health data from your PDF reports</Text>

        {/* Upload Box */}
        <TouchableOpacity style={styles.uploadBox} onPress={pickDocument} activeOpacity={0.8}>
          <Ionicons name="cloud-upload-outline" size={52} color={COLORS.accent} />
          <Text style={styles.uploadText}>
            {selectedFile ? selectedFile.name : 'Tap to select PDF report'}
          </Text>
          <Text style={styles.uploadHint}>Supports: Medical reports, Lab results, Discharge summaries</Text>
        </TouchableOpacity>

        {selectedFile && !processing && !done && (
          <TouchableOpacity style={styles.processBtn} onPress={processReport}>
            <Ionicons name="sparkles" size={20} color="#fff" />
            <Text style={styles.processBtnText}>Process with AI</Text>
          </TouchableOpacity>
        )}

        {/* Processing Steps */}
        {processing && (
          <View style={styles.stepsCard}>
            <Text style={styles.stepsTitle}>🤖 AI Processing</Text>
            {AI_STEPS.map((step, idx) => (
              <View key={step.id} style={styles.stepRow}>
                <View style={[styles.stepIcon,
                  { backgroundColor: idx <= currentStep ? COLORS.accent + '30' : COLORS.cardBorder }]}>
                  <Ionicons
                    name={idx < currentStep ? 'checkmark' : step.icon}
                    size={16}
                    color={idx <= currentStep ? COLORS.accent : COLORS.textMuted}
                  />
                </View>
                <Text style={[styles.stepLabel,
                  { color: idx <= currentStep ? COLORS.textPrimary : COLORS.textMuted }]}>
                  {step.label}
                </Text>
                {idx === currentStep && (
                  <View style={styles.activeIndicator} />
                )}
              </View>
            ))}
          </View>
        )}

        {/* Success */}
        {done && (
          <View style={styles.successCard}>
            <Ionicons name="checkmark-circle" size={44} color={COLORS.success} />
            <Text style={styles.successTitle}>Report Processed!</Text>
            <Text style={styles.successText}>
              AI has extracted health data and updated your summary. Check the Summary tab.
            </Text>
          </View>
        )}

        {/* Uploaded Reports */}
        <Text style={styles.sectionTitle}>Uploaded Reports ({reports.length})</Text>
        {reports.map((r) => (
          <View key={r.id} style={styles.reportCard}>
            <View style={styles.reportIconBox}>
              <Ionicons name="document" size={22} color={COLORS.accent} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.reportName}>{r.name}</Text>
              <Text style={styles.reportMeta}>{r.type} • {r.date} • {r.hospital}</Text>
              {r.findings ? <Text style={styles.reportFindings}>{r.findings}</Text> : null}
            </View>
            <View style={styles.processedBadge}>
              <Text style={styles.processedText}>✓ AI</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  title: { color: COLORS.textPrimary, fontSize: 22, fontWeight: '700', marginBottom: 4 },
  subtitle: { color: COLORS.textSecondary, fontSize: 13, marginBottom: SPACING.lg },
  uploadBox: {
    borderWidth: 2, borderColor: COLORS.accent + '60', borderStyle: 'dashed',
    borderRadius: RADIUS.xl, padding: SPACING.xl,
    alignItems: 'center', gap: 12, backgroundColor: COLORS.accent + '08',
    marginBottom: SPACING.md,
  },
  uploadText: { color: COLORS.textPrimary, fontWeight: '600', fontSize: 15, textAlign: 'center' },
  uploadHint: { color: COLORS.textMuted, fontSize: 11, textAlign: 'center' },
  processBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, backgroundColor: COLORS.accent, borderRadius: RADIUS.lg,
    padding: SPACING.md, marginBottom: SPACING.md,
  },
  processBtnText: { color: COLORS.primary, fontWeight: '700', fontSize: 16 },
  stepsCard: {
    backgroundColor: COLORS.cardBg, borderRadius: RADIUS.lg, padding: SPACING.md,
    marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.cardBorder,
  },
  stepsTitle: { color: COLORS.accent, fontWeight: '700', fontSize: 15, marginBottom: 14 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  stepIcon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  stepLabel: { fontSize: 13, flex: 1 },
  activeIndicator: {
    width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.accent,
  },
  successCard: {
    backgroundColor: COLORS.success + '15', borderRadius: RADIUS.lg,
    padding: SPACING.lg, alignItems: 'center', gap: 8,
    borderWidth: 1, borderColor: COLORS.success + '40', marginBottom: SPACING.md,
  },
  successTitle: { color: COLORS.success, fontWeight: '700', fontSize: 18 },
  successText: { color: COLORS.textSecondary, fontSize: 13, textAlign: 'center' },
  sectionTitle: { color: COLORS.textPrimary, fontSize: 16, fontWeight: '700', marginVertical: SPACING.md },
  reportCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 12,
    backgroundColor: COLORS.cardBg, borderRadius: RADIUS.md,
    padding: SPACING.md, marginBottom: SPACING.sm,
    borderWidth: 1, borderColor: COLORS.cardBorder,
  },
  reportIconBox: {
    width: 44, height: 44, borderRadius: RADIUS.sm,
    backgroundColor: COLORS.accent + '20', alignItems: 'center', justifyContent: 'center',
  },
  reportName: { color: COLORS.textPrimary, fontWeight: '600', fontSize: 13 },
  reportMeta: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
  reportFindings: { color: COLORS.textMuted, fontSize: 11, marginTop: 4, fontStyle: 'italic' },
  processedBadge: {
    backgroundColor: COLORS.success + '20', borderRadius: RADIUS.full,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  processedText: { color: COLORS.success, fontSize: 10, fontWeight: '700' },
});