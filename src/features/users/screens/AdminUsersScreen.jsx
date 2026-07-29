import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen, ScreenHeader, Card, Badge, Banner, EmptyState, LamplightPulse, ChipSelect } from '../../../shared/components';
import { ADMIN_ROLE, ALL_ROLES, CAREGIVER_ROLE, ELDERLY_ROLE, ROLE_LABELS } from '../../../shared/constants/roles';
import { colors, fonts, spacing } from '../../../shared/constants/theme';
import { useUsersByRole } from '../hooks/useUsersByRole';

const TAB_OPTIONS = [
  { value: ELDERLY_ROLE, label: 'Adultos mayores' },
  { value: CAREGIVER_ROLE, label: 'Cuidadores' },
  { value: ADMIN_ROLE, label: 'Administradores' },
];

const ROLE_OPTIONS = ALL_ROLES.map((r) => ({ value: r, label: ROLE_LABELS[r] }));

export const AdminUsersScreen = () => {
  const [tab, setTab] = useState(ELDERLY_ROLE);
  const { users, loading, error, changeRole } = useUsersByRole(tab);

  return (
    <Screen>
      <ScreenHeader eyebrow="Administración" title="Usuarios y roles" description="Gestiona qué rol tiene cada cuenta." />

      <ChipSelect options={TAB_OPTIONS} value={tab} onChange={setTab} />
      <View style={{ height: spacing.lg }} />

      <Banner tone="error">{error}</Banner>

      {loading && !users.length ? (
        <LamplightPulse label="Cargando usuarios…" />
      ) : !users.length ? (
        <EmptyState title="Sin usuarios en este rol" />
      ) : (
        <View style={{ gap: spacing.md }}>
          {users.map((u) => (
            <Card key={u.id}>
              <Text style={styles.name}>
                {u.name} {u.surname}
              </Text>
              <Text style={styles.meta}>{u.email}</Text>
              <View style={styles.row}>
                <Badge soft color={u.status ? colors.sage : colors.clay}>
                  {u.status ? 'Activo' : 'Inactivo'}
                </Badge>
              </View>
              <ChipSelect options={ROLE_OPTIONS} value={u.role} onChange={(v) => changeRole(u.id, v)} />
            </Card>
          ))}
        </View>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  name: {
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    color: colors.ink,
  },
  meta: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkSoft,
    marginBottom: spacing.sm,
  },
  row: {
    marginBottom: spacing.md,
  },
});
