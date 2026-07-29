import Constants from 'expo-constants';

// Android emulators can't reach "localhost" on the host machine — use 10.0.2.2.
// Override at runtime via app.json -> expo.extra.apiBaseUrl for physical devices.
const fallback = 'http://10.0.2.2:3000/api/v1';

export const API_BASE_URL = Constants.expoConfig?.extra?.apiBaseUrl || fallback;
