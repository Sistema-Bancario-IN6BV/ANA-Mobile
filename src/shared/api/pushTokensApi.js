import { httpClient } from './httpClient';

export const pushTokensApi = {
  register: (token) => httpClient.post('/push-tokens', { token }).then((r) => r.data),
};
