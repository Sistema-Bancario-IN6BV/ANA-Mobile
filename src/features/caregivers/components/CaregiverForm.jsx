import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView } from 'expo-camera';
import { ScanQrCode, X } from 'lucide-react-native';
import { TextField, ChipSelect, Button, Banner } from '../../../shared/components';
import { RELATIONSHIP_LABEL } from '../../../shared/constants/clinical';
import { colors, fonts, spacing } from '../../../shared/constants/theme';

const RELATIONSHIP_OPTIONS = Object.entries(RELATIONSHIP_LABEL).map(([value, label]) => ({ value, label }));

export const CaregiverForm = ({ onSubmit, loading, error }) => {
  const [caregiver, setCaregiver] = useState('');
  const [relationship, setRelationship] = useState('FAMILIAR');
  const [isPrimary, setIsPrimary] = useState(false);
  const [notes, setNotes] = useState('');
  const [scanning, setScanning] = useState(false);

  const submit = () => onSubmit({ caregiver, relationship, isPrimary, notes: notes || undefined });

  const handleScan = ({ data }) => {
    setCaregiver(data);
    setScanning(false);
  };

  return (
    <View style={{ gap: spacing.lg }}>
      <Banner tone="error">{error}</Banner>

      <View style={styles.idRow}>
        <View style={{ flex: 1 }}>
          <TextField
            label="ID del cuidador"
            hint="Pídele a tu cuidador que te muestre su QR o comparta su ID desde su perfil."
            value={caregiver}
            onChangeText={setCaregiver}
            autoCapitalize="none"
          />
        </View>
        <Pressable style={styles.scanBtn} onPress={() => setScanning(true)}>
          <ScanQrCode size={22} color={colors.dusk700} />
        </Pressable>
      </View>

      <Modal visible={scanning} animationType="slide">
        <View style={styles.scannerWrap}>
          <CameraView
            facing="back"
            onBarcodeScanned={handleScan}
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.scannerOverlay}>
            <View style={styles.scanFrame} />
            <Text style={styles.scanHint}>Apunta la cámara al QR del cuidador</Text>
          </View>
          <Pressable style={styles.cancelBtn} onPress={() => setScanning(false)}>
            <X size={20} color={colors.white} />
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>
      </Modal>

      <ChipSelect label="Relación" options={RELATIONSHIP_OPTIONS} value={relationship} onChange={setRelationship} />
      <Pressable style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }} onPress={() => setIsPrimary((v) => !v)}>
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: 6,
            borderWidth: 1.5,
            borderColor: colors.border,
            backgroundColor: isPrimary ? colors.lamplight : colors.white,
          }}
        />
        <Text style={{ fontFamily: fonts.bodyBold, fontSize: 14, color: colors.ink }}>Cuidador principal</Text>
      </Pressable>
      <TextField label="Notas (opcional)" value={notes} onChangeText={setNotes} multiline />
      <Button title="Vincular cuidador" loading={loading} disabled={!caregiver} onPress={submit} />
    </View>
  );
};

const styles = StyleSheet.create({
  idRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  scanBtn: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.lamplightDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  scannerWrap: {
    flex: 1,
    backgroundColor: '#000',
  },
  scannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  scanFrame: {
    width: 240,
    height: 240,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: colors.white,
  },
  scanHint: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.white,
    textAlign: 'center',
  },
  cancelBtn: {
    position: 'absolute',
    bottom: 48,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: 50,
  },
  cancelText: {
    fontFamily: fonts.bodyBold,
    fontSize: 15,
    color: colors.white,
  },
});
