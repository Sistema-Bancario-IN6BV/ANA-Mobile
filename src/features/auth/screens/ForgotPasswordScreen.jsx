import { StyleSheet, Text, View } from 'react-native';
import { Screen, TextField, Button, Banner } from '../../../shared/components';
import { colors, fonts, spacing } from '../../../shared/constants/theme';
import { useForgotPassword } from '../hooks/useForgotPassword';

export const ForgotPasswordScreen = ({ navigation }) => {
  const { email, setEmail, submit, loading, error, sent } = useForgotPassword();

  return (
    <Screen>
      <Text style={styles.title}>Recupera tu contraseña</Text>
      <Text style={styles.subtitle}>Te enviaremos un enlace para crear una nueva.</Text>

      <Banner tone="error">{error}</Banner>

      {sent ? (
        <Banner tone="success">Si el correo existe, te llegará un enlace en unos minutos.</Banner>
      ) : (
        <View style={styles.form}>
          <TextField label="Correo electrónico" autoCapitalize="none" value={email} onChangeText={setEmail} />
          <Button title="Enviar enlace" size="lg" loading={loading} onPress={submit} />
        </View>
      )}

      <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
        Volver a iniciar sesión
      </Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.display,
    fontSize: 26,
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
  link: {
    marginTop: spacing.xl,
    fontFamily: fonts.bodyBold,
    color: colors.lamplight700,
    textAlign: 'center',
  },
});
