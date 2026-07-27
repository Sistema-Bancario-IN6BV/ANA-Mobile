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
import { Mail, Lock, Eye, EyeOff, Plus, LogIn } from 'lucide-react-native';
import { Banner } from '../../../shared/components';
import { colors, fonts, spacing, radius } from '../../../shared/constants/theme';
import { useLogin } from '../hooks/useLogin';

const md = colors.md;

const HealthAssistLogo = () => (
  <View style={styles.logoWrap}>
    <View style={styles.logoIcon}>
      <Plus size={28} color={md.onPrimaryContainer} />
    </View>
    <Text style={styles.logoText}>HealthAssist</Text>
  </View>
);

export const LoginScreen = ({ navigation }) => {
  const { emailOrUsername, setEmailOrUsername, password, setPassword, login, loading, error } =
    useLogin();
  const [showPass, setShowPass] = useState(false);

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <HealthAssistLogo />

        <Text style={styles.title}>Bienvenido de nuevo</Text>
        <Text style={styles.subtitle}>Ana está lista para ayudarte hoy.</Text>

        <Banner tone="error">{error}</Banner>

        <View style={styles.form}>
          {/* Email */}
          <View style={styles.fieldWrap}>
            <Text style={styles.label}>Correo electrónico</Text>
            <View style={styles.inputRow}>
              <Mail size={16} color={md.outline} style={{ marginRight: spacing.sm }} />
              <TextInput
                style={styles.input}
                placeholder="ejemplo@correo.com"
                placeholderTextColor={md.outline}
                autoCapitalize="none"
                keyboardType="email-address"
                value={emailOrUsername}
                onChangeText={setEmailOrUsername}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.fieldWrap}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Contraseña</Text>
              <Pressable onPress={() => navigation.navigate('ForgotPassword')}>
                <Text style={styles.forgotLink}>¿Olvidaste tu contraseña?</Text>
              </Pressable>
            </View>
            <View style={styles.inputRow}>
              <Lock size={16} color={md.outline} style={{ marginRight: spacing.sm }} />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="••••••••"
                placeholderTextColor={md.outline}
                secureTextEntry={!showPass}
                value={password}
                onChangeText={setPassword}
              />
              <Pressable onPress={() => setShowPass(v => !v)} style={styles.eyeBtn}>
                {showPass ? <EyeOff size={16} color={md.outline} /> : <Eye size={16} color={md.outline} />}
              </Pressable>
            </View>
          </View>

          {/* CTA */}
          <Pressable
            style={[styles.cta, loading && styles.ctaDisabled]}
            onPress={login}
            disabled={loading}
          >
            {loading ? (
              <Text style={styles.ctaText}>Iniciando…</Text>
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={styles.ctaText}>Iniciar Sesión</Text>
                <LogIn size={18} color={md.onPrimaryContainer} />
              </View>
            )}
          </Pressable>
        </View>

        {/* Sign up */}
        <View style={styles.signupRow}>
          <Text style={styles.signupText}>¿No tienes una cuenta? </Text>
          <Pressable onPress={() => navigation.navigate('Register')}>
            <Text style={styles.signupLink}>Regístrate aquí</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: md.background },
  scroll: {
    flexGrow: 1,
    padding: spacing.xl,
    paddingTop: spacing.xxl,
    alignItems: 'stretch',
  },

  /* Logo */
  logoWrap: { alignItems: 'center', marginBottom: spacing.xl },
  logoIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: md.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  logoText: { fontFamily: fonts.display, fontSize: 18, color: md.primary },

  /* Headings */
  title: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: md.onSurface,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: md.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },

  /* Form */
  form: { gap: spacing.md },
  fieldWrap: { gap: spacing.xs },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    letterSpacing: 0.4,
    color: md.onSurfaceVariant,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotLink: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: md.primary,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: md.surfaceContainerLowest,
    borderWidth: 1.5,
    borderColor: md.outlineVariant,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    minHeight: 52,
  },
  input: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 15,
    color: md.onSurface,
    paddingVertical: spacing.sm,
  },
  eyeBtn: { paddingLeft: spacing.sm },

  /* CTA */
  cta: {
    backgroundColor: md.primaryContainer,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  ctaDisabled: { opacity: 0.6 },
  ctaText: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: md.onPrimaryContainer,
  },

  /* Sign up */
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xl,
  },
  signupText: { fontFamily: fonts.body, fontSize: 14, color: md.onSurfaceVariant },
  signupLink: { fontFamily: fonts.display, fontSize: 14, color: md.primary },
});
