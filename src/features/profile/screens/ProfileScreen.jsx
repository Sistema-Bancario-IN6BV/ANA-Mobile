import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { QrCode, X } from 'lucide-react-native';
import { Screen, Card, Badge, Banner, LamplightPulse, Button } from '../../../shared/components';
import { colors, fonts, spacing } from '../../../shared/constants/theme';
import { ROLE_LABELS } from '../../../shared/constants/roles';
import { formatDate, initials } from '../../../shared/utils/formatters';
import { useAuth } from '../../../shared/hooks/useAuth';
import { useProfile } from '../hooks/useProfile';

export const ProfileScreen = () => {
  const { profile, loading, error } = useProfile();
  const { logout } = useAuth();
  const [showQr, setShowQr] = useState(false);

  return (
    <Screen>
      <Text style={styles.title}>Mi perfil</Text>
      <Banner tone="error">{error}</Banner>

      {loading && !profile ? (
        <LamplightPulse label="Cargando tu perfil…" />
      ) : profile ? (
        <Card style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials(profile.name, profile.surname)}</Text>
          </View>
          <Text style={styles.name}>
            {profile.name} {profile.surname}
          </Text>
          <Badge soft color={colors.dusk}>
            {ROLE_LABELS[profile.role]}
          </Badge>

          <View style={styles.fields}>
            <Field label="Usuario" value={profile.username} />
            <Field label="Correo" value={profile.email} />
            <Field label="Teléfono" value={profile.phone || '—'} />
            <Field label="Miembro desde" value={formatDate(profile.createdAt)} />
            <Field label="Tu ID (para vincular cuidado)" value={profile.id} mono />
            <Pressable style={styles.qrBtn} onPress={() => setShowQr(true)}>
              <QrCode size={16} color={colors.dusk700} />
              <Text style={styles.qrBtnText}>Mostrar mi QR</Text>
            </Pressable>
          </View>

          <Modal visible={showQr} transparent animationType="fade">
            <Pressable style={styles.qrBackdrop} onPress={() => setShowQr(false)}>
              <View style={styles.qrModal}>
                <View style={styles.qrModalHeader}>
                  <Text style={styles.qrModalTitle}>Mi código QR</Text>
                  <Pressable onPress={() => setShowQr(false)} style={styles.qrCloseBtn}>
                    <X size={18} color={colors.inkSoft} />
                  </Pressable>
                </View>
                <Text style={styles.qrModalHint}>
                  Muestra este código al adulto mayor para que te vincule como cuidador.
                </Text>
                <View style={styles.qrCode}>
                  <QRCode value={profile.id} size={200} />
                </View>
              </View>
            </Pressable>
          </Modal>
        </Card>
      ) : null}

      <Button title="Cerrar sesión" variant="ghost" onPress={logout} style={styles.logout} />
    </Screen>
  );
};

const Field = ({ label, value, mono }) => (
  <View style={styles.field}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <Text style={[styles.fieldValue, mono && styles.mono]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.ink,
    marginBottom: spacing.lg,
  },
  card: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.lamplightDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarText: {
    fontFamily: fonts.bodyBold,
    fontSize: 22,
    color: colors.dusk700,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.ink,
  },
  fields: {
    width: '100%',
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  field: {
    width: '100%',
  },
  fieldLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    textTransform: 'uppercase',
    color: colors.inkSoft,
  },
  fieldValue: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.ink,
  },
  mono: {
    fontFamily: fonts.mono,
    fontSize: 12,
  },
  logout: {
    marginTop: spacing.xl,
  },

  /* QR button */
  qrBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.dusk700,
    marginTop: spacing.xs,
  },
  qrBtnText: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.dusk700,
  },

  /* QR Modal */
  qrBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  qrModal: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 320,
    gap: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  qrModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qrModalTitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.ink,
  },
  qrCloseBtn: {
    padding: spacing.xs,
    borderRadius: 8,
  },
  qrModalHint: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkSoft,
    lineHeight: 19,
  },
  qrCode: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: spacing.md,
    borderRadius: 12,
  },
});
