import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Requests permission and configures the channel used for ANA's risk alerts
// (caregivers/admins get pushed when a new alert lands).
export const registerForAlertNotifications = async () => {
  if (!Device.isDevice) return null;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('ana-alerts', {
      name: 'Alertas de ANA',
      importance: Notifications.AndroidImportance.HIGH,
      lightColor: '#10b981',
    });
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  let status = existing;
  if (existing !== 'granted') {
    const { status: requested } = await Notifications.requestPermissionsAsync();
    status = requested;
  }
  if (status !== 'granted') return null;

  const token = await Notifications.getExpoPushTokenAsync();
  return token.data;
};

export const notifyLocalAlert = (title, body) =>
  Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: null,
  });

// ──────────────────────────────────────────────
// Recordatorios de medicamentos — notificaciones locales diarias, sin
// depender de conexión ni del backend en el momento de la toma.
// ──────────────────────────────────────────────
const MEDICATION_CHANNEL = 'medication-reminders';

const ensureNotificationPermission = async () => {
  if (!Device.isDevice) return false;

  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;
  const { status: requested } = await Notifications.requestPermissionsAsync();
  return requested === 'granted';
};

const setupMedicationChannel = async () => {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(MEDICATION_CHANNEL, {
      name: 'Recordatorios de medicamentos',
      importance: Notifications.AndroidImportance.HIGH,
      lightColor: '#10b981',
    });
  }
};

// Cancela todos los recordatorios previamente programados para un medicamento,
// sin importar cuántos horarios tenía antes.
export const cancelMedicationReminders = async (medicationId) => {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  const toCancel = scheduled.filter((n) => n.identifier?.startsWith(`medication-${medicationId}-`));
  await Promise.all(toCancel.map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)));
};

// Programa una notificación diaria repetida por cada horario (HH:mm) del medicamento.
// Devuelve false si el usuario no concedió permiso de notificaciones.
export const scheduleMedicationReminders = async (medication) => {
  const granted = await ensureNotificationPermission();
  if (!granted) return false;

  await setupMedicationChannel();
  await cancelMedicationReminders(medication._id);

  await Promise.all(
    (medication.times || []).map((time, index) => {
      const [hour, minute] = time.split(':').map(Number);
      return Notifications.scheduleNotificationAsync({
        identifier: `medication-${medication._id}-${index}`,
        content: {
          title: 'Hora de tu medicamento',
          body: `${medication.name} — ${medication.dose}`,
          sound: true,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour,
          minute,
          channelId: MEDICATION_CHANNEL,
        },
      });
    })
  );

  return true;
};
