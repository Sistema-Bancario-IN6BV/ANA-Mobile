import { useState } from 'react';
import { View } from 'react-native';
import { TextField, ChipSelect, Button, Banner } from '../../../shared/components';
import { MEASURE_TYPE_LABEL } from '../../../shared/constants/clinical';
import { spacing } from '../../../shared/constants/theme';

const MEASURE_OPTIONS = Object.entries(MEASURE_TYPE_LABEL).map(([value, label]) => ({ value, label }));

export const GlucoseForm = ({ onSubmit, loading, error }) => {
  const [glucoseLevel, setGlucoseLevel] = useState('');
  const [measureType, setMeasureType] = useState('AYUNAS');
  const [notes, setNotes] = useState('');

  const submit = () =>
    onSubmit({ glucoseLevel: Number(glucoseLevel), measureType, notes: notes || undefined });

  return (
    <View style={{ gap: spacing.lg }}>
      <Banner tone="error">{error}</Banner>
      <TextField
        label="Nivel de glucosa (mg/dL)"
        keyboardType="number-pad"
        value={glucoseLevel}
        onChangeText={setGlucoseLevel}
      />
      <ChipSelect label="Tipo de medición" options={MEASURE_OPTIONS} value={measureType} onChange={setMeasureType} />
      <TextField label="Notas (opcional)" value={notes} onChangeText={setNotes} multiline />
      <Button title="Guardar lectura" loading={loading} disabled={!glucoseLevel} onPress={submit} />
    </View>
  );
};
