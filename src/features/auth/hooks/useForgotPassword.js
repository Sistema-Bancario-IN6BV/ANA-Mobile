import { useState } from 'react';
import { authApi } from '../../../shared/api';
import { useAsync } from '../../../shared/hooks/useAsync';

export const useForgotPassword = () => {
  const { loading, error, run } = useAsync();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = () =>
    run(async () => {
      await authApi.forgotPassword(email);
      setSent(true);
    });

  return { email, setEmail, submit, loading, error, sent };
};
