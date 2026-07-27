import { useEffect, useRef } from 'react';
import { Animated, Modal, StyleSheet, Text, View } from 'react-native';
import { Mail } from 'lucide-react-native';
import { Screen, TextField, Button, Banner, ChipSelect } from '../../../shared/components';
import { colors, fonts, spacing } from '../../../shared/constants/theme';
import { useRegister } from '../hooks/useRegister';

const ROLE_OPTIONS = [
  { value: 'ELDERLY_ROLE', label: 'Soy adulto mayor' },
  { value: 'CAREGIVER_ROLE', label: 'Soy cuidador/a' },
];

export const RegisterScreen = ({ navigation }) => {
  const { form, setField, register, loading, error, done } = useRegister();
  const slideAnim = useRef(new Animated.Value(-160)).current;

  useEffect(() => {
    if (done) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 60,
        friction: 10,
      }).start();
    }
  }, [done]);

  return (
    <Screen>
      <Modal visible={done} transparent animationType="none">
        <View style={styles.backdrop}>
          <Animated.View style={[styles.notification, { transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.notifHeader}>
              <Mail size={22} color={colors.dusk700} />
              <Text style={styles.notifTitle}>Revisa tu correo</Text>
            </View>
            <Text style={styles.notifBody}>
              Te enviamos un enlace para verificar tu cuenta. Ábrelo desde tu correo para activar tu acceso.
            </Text>
            <Button title="Volver a iniciar sesión" variant="dusk" onPress={() => navigation.navigate('Login')} />
          </Animated.View>
        </View>
      </Modal>

      <Text style={styles.title}>Crea tu cuenta</Text>
      <Text style={styles.subtitle}>Pocos datos, para empezar a acompañar hoy.</Text>

      <Banner tone="error">{error}</Banner>

      <View style={styles.form}>
        <ChipSelect options={ROLE_OPTIONS} value={form.role} onChange={(v) => setField('role', v)} />
        <TextField label="Nombre" value={form.name} onChangeText={(v) => setField('name', v)} />
        <TextField label="Apellido" value={form.surname} onChangeText={(v) => setField('surname', v)} />
        <TextField label="Usuario" autoCapitalize="none" value={form.username} onChangeText={(v) => setField('username', v)} />
        <TextField
          label="Correo electrónico"
          autoCapitalize="none"
          keyboardType="email-address"
          value={form.email}
          onChangeText={(v) => setField('email', v)}
        />
        <TextField
          label="Teléfono (8 dígitos)"
          keyboardType="number-pad"
          maxLength={8}
          value={form.phone}
          onChangeText={(v) => setField('phone', v)}
        />
        <TextField
          label="Contraseña"
          secureTextEntry
          value={form.password}
          onChangeText={(v) => setField('password', v)}
        />
        <Button title="Crear cuenta" size="lg" loading={loading} onPress={register} />
      </View>

      <Text style={styles.footer}>
        ¿Ya tienes cuenta?{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
          Inicia sesión
        </Text>
      </Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.inkSoft,
    marginBottom: spacing.xl,
  },
  form: {
    gap: spacing.lg,
  },
  footer: {
    textAlign: 'center',
    marginTop: spacing.xl,
    fontFamily: fonts.body,
    color: colors.inkSoft,
  },
  link: {
    fontFamily: fonts.bodyBold,
    color: colors.lamplight700,
  },

  /* Email notification overlay */
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  notification: {
    marginHorizontal: 20,
    marginTop: 48,
    borderRadius: 20,
    backgroundColor: colors.white,
    padding: spacing.xl,
    gap: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  notifHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  notifTitle: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.ink,
  },
  notifBody: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.inkSoft,
    lineHeight: 21,
  },
});
