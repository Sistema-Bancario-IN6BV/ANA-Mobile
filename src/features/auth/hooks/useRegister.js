import { useState } from 'react';
import { authApi } from '../../../shared/api';
import { useAsync } from '../../../shared/hooks/useAsync';

const initial = {
  role: 'ELDERLY_ROLE',
  name: '',
  surname: '',
  username: '',
  email: '',
  phone: '',
  password: '',
};

export const useRegister = () => {
  const { loading, error, run } = useAsync();
  const [form, setForm] = useState(initial);
  const [done, setDone] = useState(false);

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const register = () =>
    run(async () => {
      await authApi.register(form);
      setDone(true);
    });

  return { form, setField, register, loading, error, done };
};
