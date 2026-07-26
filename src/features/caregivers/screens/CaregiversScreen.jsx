import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen, ScreenHeader, Card, Badge, Button, Banner, EmptyState, LamplightPulse, AppModal } from '../../../shared/components';
import { RELATIONSHIP_LABEL } from '../../../shared/constants/clinical';
import { colors, fonts, spacing } from '../../../shared/constants/theme';
import { ELDERLY_ROLE } from '../../../shared/constants/roles';
import { formatDate } from '../../../shared/utils/formatters';
import { useAuth } from '../../../shared/hooks/useAuth';
import { useCaregivers } from '../hooks/useCaregivers';
import { CaregiverForm } from '../components/CaregiverForm';

export const CaregiversScreen = () => {
  const { role } = useAuth();
  const { links, loading, error, create, deactivate } = useCaregivers();
  const [open, setOpen] = useState(false);
  const [formState, setFormState] = useState({ loading: false, error: null });
  const canCreate = role === ELDERLY_ROLE;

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
        eyebrow="Red de cuidado"
        title={role === ELDERLY_ROLE ? 'Mis cuidadores' : 'Vínculos de cuidado'}
        description="Las personas que reciben tus avisos y pueden ver tus signos vitales."
        actions={canCreate ? <Button title="Vincular cuidador" onPress={() => setOpen(true)} /> : null}
      />

      <Banner tone="error">{error}</Banner>

      {loading && !links.length ? (
        <LamplightPulse label="Cargando vínculos…" />
      ) : !links.length ? (
        <EmptyState
          title="Sin vínculos todavía"
          description={canCreate ? 'Vincula a un familiar o cuidador.' : 'Todavía no hay vínculos registrados.'}
          action={canCreate ? <Button title="Vincular cuidador" onPress={() => setOpen(true)} /> : null}
        />
      ) : (
        <View style={{ gap: spacing.md }}>
          {links.map((link) => (
            <Card key={link._id}>
              <View style={styles.top}>
                <Badge soft color={colors.dusk}>
                  {RELATIONSHIP_LABEL[link.relationship] || link.relationship}
                </Badge>
                {link.isPrimary && <Badge color={colors.lamplight}>Principal</Badge>}
              </View>
              <Text style={styles.id}>
                {role === ELDERLY_ROLE ? 'Cuidador' : 'Adulto mayor'}:{' '}
                {role === ELDERLY_ROLE ? (link.caregiverName || link.caregiver) : (link.elderlyName || link.elderly)}
              </Text>
              {link.notes ? <Text style={styles.notes}>{link.notes}</Text> : null}
              <Text style={styles.meta}>Desde {formatDate(link.createdAt)}</Text>
              <Pressable onPress={() => deactivate(link._id)}>
                <Text style={styles.remove}>Quitar vínculo</Text>
              </Pressable>
            </Card>
          ))}
        </View>
      )}

      <AppModal visible={open} title="Vincular cuidador" onClose={() => setOpen(false)}>
        <CaregiverForm onSubmit={handleCreate} loading={formState.loading} error={formState.error} />
      </AppModal>
    </Screen>
  );
};

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  id: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.ink,
  },
  notes: {
    marginTop: spacing.xs,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.ink,
  },
  meta: {
    marginTop: spacing.xs,
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.inkSoft,
  },
  remove: {
    marginTop: spacing.sm,
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.clay,
  },
});
