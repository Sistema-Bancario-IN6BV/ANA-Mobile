import { useState } from 'react';
import { View } from 'react-native';
import { TextField, Button, Banner } from '../../../shared/components';
import { spacing } from '../../../shared/constants/theme';

export const BloodPressureForm = ({ onSubmit, loading, error }) => {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [pulse, setPulse] = useState('');
  const [notes, setNotes] = useState('');

  const submit = () =>
    onSubmit({
      systolic: Number(systolic),
      diastolic: Number(diastolic),
      pulse: pulse ? Number(pulse) : undefined,
      notes: notes || undefined,
    });

  return (
    <View style={{ gap: spacing.lg }}>
      <Banner tone="error">{error}</Banner>
      <TextField label="Sistólica" keyboardType="number-pad" value={systolic} onChangeText={setSystolic} />
      <TextField label="Diastólica" keyboardType="number-pad" value={diastolic} onChangeText={setDiastolic} />
      <TextField label="Pulso (opcional)" keyboardType="number-pad" value={pulse} onChangeText={setPulse} />
      <TextField label="Notas (opcional)" value={notes} onChangeText={setNotes} multiline />
      <Button title="Guardar lectura" loading={loading} disabled={!systolic || !diastolic} onPress={submit} />
    </View>
  );
};
