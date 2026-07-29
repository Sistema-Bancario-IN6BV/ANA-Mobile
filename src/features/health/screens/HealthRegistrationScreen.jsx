import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useAsync } from '../../../shared/hooks/useAsync';
import { glucoseApi, bloodPressureApi } from '../../../shared/api';
import { MEASURE_TYPE_LABEL } from '../../../shared/constants/clinical';
import { colors, fonts, spacing } from '../../../shared/constants/theme';

const md = colors.md;

const SectionCard = ({ title, emoji, accentColor, children }) => (
  <View style={[styles.sectionCard, { borderLeftColor: accentColor }]}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionEmoji}>{emoji}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    {children}
  </View>
);

const BigInput = ({ label, value, onChangeText, unit, keyboardType = 'number-pad', style }) => (
  <View style={[styles.bigInputWrap, style]}>
    <TextInput
      style={styles.bigInput}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      placeholder="—"
      placeholderTextColor={md.outline}
    />
    {unit ? <Text style={styles.bigInputUnit}>{unit}</Text> : null}
    <Text style={styles.bigInputLabel}>{label}</Text>
  </View>
);

const ChipRow = ({ options, value, onChange }) => (
  <View style={styles.chipRow}>
    {options.map(({ value: v, label }) => (
      <Pressable
        key={v}
        style={[styles.chip, value === v && styles.chipActive]}
        onPress={() => onChange(v)}
      >
        <Text style={[styles.chipText, value === v && styles.chipTextActive]}>{label}</Text>
      </Pressable>
    ))}
  </View>
);

const BP_STATUS = [
  { value: 'NORMAL', label: 'Normal' },
  { value: 'ELEVADA', label: 'Elevada' },
  { value: 'ALTA', label: 'Alta' },
];

const GLUCOSE_TYPES = Object.entries(MEASURE_TYPE_LABEL).map(([value, label]) => ({ value, label }));

export const HealthRegistrationScreen = ({ navigation }) => {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [pulse, setPulse] = useState('');
  const [bpStatus, setBpStatus] = useState('NORMAL');
  const [glucose, setGlucose] = useState('');
  const [measureType, setMeasureType] = useState('AYUNAS');
  const [notes, setNotes] = useState('');

  const { loading: bpLoading, run: runBp, error: bpError } = useAsync();
  const { loading: gLoading, run: runG, error: gError } = useAsync();

  const loading = bpLoading || gLoading;
  const error = bpError || gError;

  const now = new Date();
  const dateStr = now.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
  const timeStr = now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });

  const handleSave = async () => {
    const tasks = [];
    if (systolic && diastolic) {
      tasks.push(
        runBp(() => bloodPressureApi.create({
          systolic: Number(systolic),
          diastolic: Number(diastolic),
          pulse: pulse ? Number(pulse) : undefined,
          notes: notes || undefined,
        }))
      );
    }
    if (glucose) {
      tasks.push(
        runG(() => glucoseApi.create({
          glucoseLevel: Number(glucose),
          measureType,
          notes: notes || undefined,
        }))
      );
    }
    if (!tasks.length) return;
    await Promise.all(tasks);
    if (!bpError && !gError) navigation.goBack();
  };

  const canSave = (systolic && diastolic) || glucose;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Nuevo Registro</Text>
            <Pressable onPress={() => navigation.goBack()} style={styles.closeBtn}>
              <Text style={styles.closeIcon}>✕</Text>
            </Pressable>
          </View>
          <Text style={styles.headerDate}>{dateStr} · {timeStr}</Text>
        </View>

        {/* BP Section */}
        <SectionCard title="Presión Arterial" emoji="❤️" accentColor={md.secondary}>
          <View style={styles.bpRow}>
            <BigInput label="SYS" value={systolic} onChangeText={setSystolic} unit="mmHg" style={{ flex: 1 }} />
            <View style={styles.bpSep}>
              <Text style={styles.bpSepText}>/</Text>
            </View>
            <BigInput label="DIA" value={diastolic} onChangeText={setDiastolic} unit="mmHg" style={{ flex: 1 }} />
          </View>
          <BigInput
            label="Pulso (opcional)"
            value={pulse}
            onChangeText={setPulse}
            unit="BPM"
            style={{ alignSelf: 'flex-start', minWidth: 120 }}
          />
          <Text style={styles.chipLabel}>Estado</Text>
          <ChipRow options={BP_STATUS} value={bpStatus} onChange={setBpStatus} />
        </SectionCard>

        {/* Glucose Section */}
        <SectionCard title="Glucosa en Sangre" emoji="💧" accentColor={md.primaryContainer}>
          <BigInput label="Nivel de glucosa" value={glucose} onChangeText={setGlucose} unit="mg/dL" />
          <Text style={styles.chipLabel}>Tipo de medición</Text>
          <ChipRow options={GLUCOSE_TYPES} value={measureType} onChange={setMeasureType} />
        </SectionCard>

        {/* Notes */}
        <View style={styles.notesWrap}>
          <Text style={styles.notesLabel}>Notas adicionales</Text>
          <TextInput
            style={styles.notesInput}
            value={notes}
            onChangeText={setNotes}
            placeholder="¿Cómo te sientes? Agrega cualquier observación…"
            placeholderTextColor={md.outline}
            multiline
            numberOfLines={3}
          />
        </View>

        {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : null}

        {/* Save */}
        <Pressable
          style={[styles.saveBtn, (!canSave || loading) && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={!canSave || loading}
        >
          <Text style={styles.saveBtnText}>
            {loading ? 'Guardando…' : 'Guardar Registro  ✓'}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: md.background },
  scroll: { padding: spacing.lg, paddingBottom: 48, gap: spacing.lg },

  /* Header */
  header: {
    backgroundColor: md.surfaceContainerLowest,
    borderRadius: 16,
    padding: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: md.primaryContainer,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontFamily: fonts.display, fontSize: 22, color: md.onSurface },
  closeBtn: {
    width: 32, height: 32,
    borderRadius: 16,
    backgroundColor: md.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: { fontFamily: fonts.bodyBold, fontSize: 14, color: md.onSurfaceVariant },
  headerDate: { fontFamily: fonts.body, fontSize: 13, color: md.onSurfaceVariant, marginTop: spacing.xs, textTransform: 'capitalize' },

  /* Section card */
  sectionCard: {
    backgroundColor: md.surfaceContainerLowest,
    borderRadius: 16,
    borderLeftWidth: 4,
    padding: spacing.lg,
    gap: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xs },
  sectionEmoji: { fontSize: 22 },
  sectionTitle: { fontFamily: fonts.display, fontSize: 16, color: md.onSurface },

  /* Big inputs */
  bpRow: { flexDirection: 'row', alignItems: 'center' },
  bpSep: { paddingHorizontal: spacing.md },
  bpSepText: { fontFamily: fonts.display, fontSize: 28, color: md.outlineVariant },
  bigInputWrap: {
    backgroundColor: md.surfaceContainerLow,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: md.outlineVariant,
    padding: spacing.md,
    alignItems: 'center',
  },
  bigInput: {
    fontFamily: fonts.display,
    fontSize: 40,
    color: md.onSurface,
    textAlign: 'center',
    width: '100%',
    padding: 0,
  },
  bigInputUnit: { fontFamily: fonts.bodyBold, fontSize: 12, color: md.onSurfaceVariant, letterSpacing: 0.5 },
  bigInputLabel: { fontFamily: fonts.body, fontSize: 11, color: md.outline, marginTop: 2 },

  /* Chips */
  chipLabel: { fontFamily: fonts.bodyBold, fontSize: 12, color: md.onSurfaceVariant, letterSpacing: 0.3 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: md.outlineVariant,
    backgroundColor: md.surfaceContainerLowest,
  },
  chipActive: { backgroundColor: md.primaryContainer, borderColor: md.primaryContainer },
  chipText: { fontFamily: fonts.bodyBold, fontSize: 13, color: md.onSurfaceVariant },
  chipTextActive: { color: md.onPrimaryContainer },

  /* Notes */
  notesWrap: { gap: spacing.sm },
  notesLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: md.onSurfaceVariant },
  notesInput: {
    backgroundColor: md.surfaceContainerLowest,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: md.outlineVariant,
    padding: spacing.md,
    fontFamily: fonts.body,
    fontSize: 15,
    color: md.onSurface,
    textAlignVertical: 'top',
    minHeight: 80,
  },

  /* Error */
  errorText: { fontFamily: fonts.bodyBold, fontSize: 13, color: '#ba1a1a', textAlign: 'center' },

  /* Save button */
  saveBtn: {
    backgroundColor: md.primaryContainer,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
  },
  saveBtnDisabled: { opacity: 0.5 },
  saveBtnText: { fontFamily: fonts.display, fontSize: 16, color: md.onPrimaryContainer },
});
