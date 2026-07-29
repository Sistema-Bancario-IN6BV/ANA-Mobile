import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen, ScreenHeader, Card, Badge, Button, Banner, EmptyState, LamplightPulse, AppModal } from '../../../shared/components';
import { colors, fonts, spacing } from '../../../shared/constants/theme';
import { formatDateTime } from '../../../shared/utils/formatters';
import { useBloodPressure } from '../hooks/useBloodPressure';
import { BloodPressureForm } from '../components/BloodPressureForm';
import { bpTone } from '../components/bpLevels';

export const BloodPressureScreen = () => {
  const { records, loading, error, create, deactivate } = useBloodPressure();
  const [open, setOpen] = useState(false);
  const [formState, setFormState] = useState({ loading: false, error: null });

  const handleCreate = async (values) => {
    setFormState({ loading: true, error: null });
    try {
      await create(values);
      setOpen(false);
      setFormState({ loading: false, error: null });
    } catch (err) {
      setFormState({ loading: false, error: err.message });
    }
  };

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Signos vitales"
        title="Presión arterial"
        description="Tus registros más recientes."
        actions={<Button title="Registrar lectura" onPress={() => setOpen(true)} />}
      />

      <Banner tone="error">{error}</Banner>

      {loading && !records.length ? (
        <LamplightPulse label="Cargando registros…" />
      ) : !records.length ? (
        <EmptyState
          title="Todavía no hay lecturas"
          description="Registra tu primera medición de presión arterial."
          action={<Button title="Registrar lectura" onPress={() => setOpen(true)} />}
        />
      ) : (
        <View style={{ gap: spacing.md }}>
          {records.map((r) => {
            const tone = bpTone(r.systolic, r.diastolic);
            return (
              <Card key={r._id}>
                <View style={styles.row}>
                  <Text style={styles.value}>
                    {r.systolic}/{r.diastolic}
                  </Text>
                  <Text style={styles.unit}>mmHg</Text>
                  <Badge soft color={tone.color}>
                    {tone.label}
                  </Badge>
                </View>
                <Text style={styles.meta}>
                  {r.pulse ? `${r.pulse} lpm · ` : ''}
                  {formatDateTime(r.measuredAt)}
                </Text>
                {r.notes ? <Text style={styles.notes}>{r.notes}</Text> : null}
                <Pressable onPress={() => deactivate(r._id)}>
                  <Text style={styles.remove}>Eliminar</Text>
                </Pressable>
              </Card>
            );
          })}
        </View>
      )}

      <AppModal visible={open} title="Registrar presión arterial" onClose={() => setOpen(false)}>
        <BloodPressureForm onSubmit={handleCreate} loading={formState.loading} error={formState.error} />
      </AppModal>
    </Screen>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  value: {
    fontFamily: fonts.mono,
    fontSize: 28,
    color: colors.dusk,
  },
  unit: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkSoft,
    marginRight: 'auto',
  },
  meta: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkSoft,
  },
  notes: {
    marginTop: spacing.xs,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.ink,
  },
  remove: {
    marginTop: spacing.sm,
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.clay,
  },
});
