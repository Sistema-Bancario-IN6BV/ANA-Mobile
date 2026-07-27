import { useState } from 'react';
import { authApi } from '../../../shared/api';
import { useAsync } from '../../../shared/hooks/useAsync';
import { useAuth } from '../../../shared/hooks/useAuth';

export const useLogin = () => {
  const { loading, error, run } = useAsync();
  const { setSession } = useAuth();
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = () =>
    run(async () => {
      const result = await authApi.login(emailOrUsername, password);
      await setSession(result.token, result.userDetails);
    });

  return { emailOrUsername, setEmailOrUsername, password, setPassword, login, loading, error };
};
