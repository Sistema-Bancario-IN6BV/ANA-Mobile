import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useMemo, useRef, useEffect } from 'react';
import { useAuth } from '../../../shared/hooks/useAuth';
import { useGlucose } from '../../glucose/hooks/useGlucose';
import { useBloodPressure } from '../../bloodPressure/hooks/useBloodPressure';
import { useAlerts } from '../../alerts/hooks/useAlerts';
import { glucoseTone } from '../../glucose/components/glucoseLevels';
import { bpTone } from '../../bloodPressure/components/bpLevels';
import { ALERT_TYPE_LABEL } from '../../../shared/constants/clinical';
import { colors, fonts, spacing } from '../../../shared/constants/theme';
import { formatRelative } from '../../../shared/utils/formatters';
import { Bell, Bot, AlertTriangle, Camera, Droplets, HeartPulse, Pill, Plus } from 'lucide-react-native';

const md = colors.md;

// Rango clínico usado únicamente para escalar las barras del sparkline (no es un umbral médico).
const GLUCOSE_CHART_MIN = 40;
const GLUCOSE_CHART_MAX = 300;

const MetricCard = ({ Icon, iconColor, borderColor, label, value, unit, badge, onPress }) => (
  <Pressable onPress={onPress} style={[styles.metricCard, { borderLeftColor: borderColor }]}>
    <View style={styles.metricTop}>
      <Icon size={20} color={iconColor} strokeWidth={1.75} />
      {badge ? (
        <View style={styles.metricBadge}>
          <Text style={styles.metricBadgeText}>{badge}</Text>
        </View>
      ) : null}
    </View>
    <Text style={styles.metricLabel}>{label}</Text>
    <View style={styles.metricValueRow}>
      <Text style={styles.metricValue}>{value}</Text>
      {unit ? <Text style={styles.metricUnit}>{unit}</Text> : null}
    </View>
  </Pressable>
);

const WeeklyChart = ({ bars }) => (
  <View style={styles.chartCard}>
    <View style={styles.chartHeader}>
      <Text style={styles.chartTitle}>Tendencia de glucosa</Text>
      <View style={styles.chartLegend}>
        <View style={styles.chartDot} />
        <Text style={styles.chartLegendText}>Últimas lecturas</Text>
      </View>
    </View>
    <View style={styles.chartBars}>
      {bars.map((h, i) => (
        <View key={i} style={styles.chartBarWrap}>
          <View style={[styles.chartBar, { height: `${h}%`, opacity: 0.2 + (i / bars.length) * 0.6 }]} />
        </View>
      ))}
    </View>
  </View>
);

const QuickAction = ({ Icon, label, bgColor, textColor, onPress }) => (
  <Pressable style={[styles.quickAction, { backgroundColor: bgColor }]} onPress={onPress}>
    <Icon size={26} color={textColor} strokeWidth={1.75} />
    <Text style={[styles.quickActionLabel, { color: textColor }]}>{label}</Text>
  </Pressable>
);

const NextStep = ({ Icon, accentColor, title, sub, action, onPress }) => (
  <Pressable style={[styles.nextStep, { borderLeftColor: accentColor }]} onPress={onPress}>
    <View style={[styles.nextStepIcon, { backgroundColor: `${accentColor}22` }]}>
      <Icon size={18} color={accentColor} strokeWidth={1.75} />
    </View>
    <View style={styles.nextStepText}>
      <Text style={styles.nextStepTitle}>{title}</Text>
      <Text style={styles.nextStepSub}>{sub}</Text>
    </View>
    {action ? <Text style={styles.nextStepAction}>{action}</Text> : null}
  </Pressable>
);

export const ElderlyHomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const name = user?.username || user?.name || 'Usuario';
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const { records: glucoseRecords } = useGlucose();
  const { records: bpRecords } = useBloodPressure();
  const { alerts } = useAlerts();

  const latestGlucose = glucoseRecords[0];
  const latestBp = bpRecords[0];
  const glucoseBadge = latestGlucose ? glucoseTone(latestGlucose.glucoseLevel) : null;
  const bpBadge = latestBp ? bpTone(latestBp.systolic, latestBp.diastolic) : null;

  const lastUpdated = [latestGlucose?.measuredAt, latestBp?.measuredAt]
    .filter(Boolean)
    .sort((a, b) => new Date(b) - new Date(a))[0];

  const trendBars = useMemo(
    () =>
      [...glucoseRecords]
        .sort((a, b) => new Date(a.measuredAt) - new Date(b.measuredAt))
        .slice(-7)
        .map((r) =>
          Math.min(
            100,
            Math.max(8, ((r.glucoseLevel - GLUCOSE_CHART_MIN) / (GLUCOSE_CHART_MAX - GLUCOSE_CHART_MIN)) * 100)
          )
        ),
    [glucoseRecords]
  );

  const nextSteps = alerts.filter((a) => !a.isRead).slice(0, 3);

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{name[0]?.toUpperCase()}</Text>
            </View>
            <View>
              <Text style={styles.greeting}>¡Hola, {name}!</Text>
              <Text style={styles.patientId}>Tu panel de salud</Text>
            </View>
          </View>
          <Pressable style={styles.bellBtn} onPress={() => navigation.navigate('Alerts')}>
            <Bell size={20} color={md.primary} strokeWidth={1.75} />
          </Pressable>
        </View>

        {/* Resumen */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionLabel}>RESUMEN DE HOY</Text>
          <Text style={styles.sectionMeta}>
            {lastUpdated ? `Actualizado ${formatRelative(lastUpdated)}` : 'Sin registros aún'}
          </Text>
        </View>

        <View style={styles.bentoGrid}>
          <View style={styles.bentoRow}>
            <MetricCard
              Icon={Droplets}
              iconColor={md.primaryContainer}
              borderColor={md.primaryContainer}
              label="Glucosa"
              value={latestGlucose ? latestGlucose.glucoseLevel : '—'}
              unit="mg/dL"
              badge={glucoseBadge ? glucoseBadge.label : 'Sin datos'}
              onPress={() => navigation.navigate('Glucose')}
            />
            <MetricCard
              Icon={HeartPulse}
              iconColor={md.secondary}
              borderColor={md.secondary}
              label="Presión Arterial"
              value={latestBp ? `${latestBp.systolic}/${latestBp.diastolic}` : '—'}
              badge={bpBadge ? bpBadge.label : 'Sin datos'}
              onPress={() => navigation.navigate('BloodPressure')}
            />
          </View>
          {trendBars.length > 1 && <WeeklyChart bars={trendBars} />}
        </View>

        {/* Acciones rápidas */}
        <Text style={styles.sectionLabel}>ACCIONES RÁPIDAS</Text>
        <View style={styles.quickGrid}>
          <QuickAction
            Icon={Plus}
            label="Registrar Vitales"
            bgColor={md.primary}
            textColor={md.onPrimary}
            onPress={() => navigation.navigate('HealthRegistration')}
          />
          <QuickAction
            Icon={Bot}
            label="Asistente Virtual"
            bgColor={md.secondary}
            textColor={md.onSecondary}
            onPress={() => navigation.navigate('Ana')}
          />
          <QuickAction
            Icon={Camera}
            label="Escanear"
            bgColor={md.tertiary}
            textColor={md.onTertiary}
            onPress={() => navigation.navigate('Scan')}
          />
          <QuickAction
            Icon={Pill}
            label="Medicamentos"
            bgColor={colors.navy}
            textColor={colors.white}
            onPress={() => navigation.navigate('Medications')}
          />
        </View>

        {/* Próximos pasos */}
        <Text style={[styles.sectionLabel, { marginTop: spacing.lg }]}>PRÓXIMOS PASOS</Text>
        <View style={styles.nextSteps}>
          {nextSteps.length === 0 && (
            <View style={styles.emptyNextSteps}>
              <Text style={styles.emptyNextStepsText}>No tienes alertas pendientes. ¡Todo en orden!</Text>
            </View>
          )}
          {nextSteps.map((alert) => (
            <NextStep
              key={alert._id}
              Icon={AlertTriangle}
              accentColor={md.tertiary}
              title={ALERT_TYPE_LABEL[alert.type] || alert.type}
              sub={formatRelative(alert.createdAt)}
              action="Ver"
              onPress={() => navigation.navigate('Alerts')}
            />
          ))}
        </View>
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: md.background },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl },

  /* Header */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: md.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: md.primaryContainer,
  },
  avatarText: { fontFamily: fonts.display, fontSize: 16, color: '#fff' },
  greeting: { fontFamily: fonts.display, fontSize: 20, color: md.primary },
  patientId: { fontFamily: fonts.body, fontSize: 12, color: md.onSurfaceVariant },
  bellBtn: {
    width: 40, height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: md.surfaceContainerLow,
  },

  /* Section labels */
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    letterSpacing: 1.2,
    color: md.onSurfaceVariant,
    marginBottom: spacing.sm,
  },
  sectionMeta: { fontFamily: fonts.body, fontSize: 11, color: md.primary },

  /* Bento grid */
  bentoGrid: { gap: spacing.sm, marginBottom: spacing.lg },
  bentoRow: { flexDirection: 'row', gap: spacing.sm },

  /* Metric card */
  metricCard: {
    flex: 1,
    backgroundColor: md.surfaceContainerLowest,
    borderRadius: 12,
    borderLeftWidth: 4,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  metricTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs },
  metricBadge: {
    backgroundColor: md.surfaceContainerHigh,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  metricBadgeText: { fontFamily: fonts.bodyBold, fontSize: 10, color: md.onSurfaceVariant },
  metricLabel: { fontFamily: fonts.bodyBold, fontSize: 11, color: md.onSurfaceVariant, marginBottom: 4 },
  metricValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  metricValue: { fontFamily: fonts.display, fontSize: 28, color: md.onSurface },
  metricUnit: { fontFamily: fonts.body, fontSize: 12, color: md.onSurfaceVariant },

  /* Chart */
  chartCard: {
    backgroundColor: md.surfaceContainerLowest,
    borderRadius: 12,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  chartTitle: { fontFamily: fonts.bodyBold, fontSize: 14, color: md.onSurface },
  chartLegend: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  chartDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: md.primaryContainer },
  chartLegendText: { fontFamily: fonts.body, fontSize: 11, color: md.onSurfaceVariant },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 64,
    borderBottomWidth: 1,
    borderBottomColor: md.outlineVariant,
    paddingHorizontal: 4,
    gap: 4,
  },
  chartBarWrap: { flex: 1, height: '100%', justifyContent: 'flex-end' },
  chartBar: { width: '100%', backgroundColor: md.primaryContainer, borderRadius: 3 },

  /* Quick actions */
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  quickAction: {
    flexBasis: '47%',
    flexGrow: 1,
    borderRadius: 12,
    paddingVertical: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  quickActionLabel: { fontFamily: fonts.display, fontSize: 12, textAlign: 'center' },

  /* Next steps */
  nextSteps: { gap: spacing.sm },
  nextStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: md.surfaceContainerLowest,
    borderRadius: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  nextStepIcon: {
    width: 40, height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextStepText: { flex: 1 },
  nextStepTitle: { fontFamily: fonts.bodyBold, fontSize: 14, color: md.onSurface },
  nextStepSub: { fontFamily: fonts.body, fontSize: 12, color: md.onSurfaceVariant },
  nextStepAction: { fontFamily: fonts.display, fontSize: 13, color: md.primary },
  emptyNextSteps: {
    padding: spacing.md,
    backgroundColor: md.surfaceContainerLowest,
    borderRadius: 12,
  },
  emptyNextStepsText: { fontFamily: fonts.body, fontSize: 13, color: md.onSurfaceVariant },
});
