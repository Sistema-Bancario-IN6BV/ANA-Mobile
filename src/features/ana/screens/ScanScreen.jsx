import { useCallback, useEffect, useRef, useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Camera as CameraIcon, FileText, X } from 'lucide-react-native';
import { Screen, ScreenHeader, Card, Badge, Button, Banner } from '../../../shared/components';
import { anaApi } from '../../../shared/api';
import { useAsync } from '../../../shared/hooks/useAsync';
import { colors, fonts, risk, spacing } from '../../../shared/constants/theme';
import { formatRelative } from '../../../shared/utils/formatters';

// Loads the last few persisted scans of a given type so past results stay visible.
const useScanHistory = (type) => {
  const [scans, setScans] = useState([]);

  const reload = useCallback(() => {
    anaApi
      .getScans(type, 5, 0)
      .then((res) => setScans(res.data || []))
      .catch(() => {});
  }, [type]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { scans, reload };
};

const CaptureModal = ({ visible, onClose, onCapture, hint }) => {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();

  const capture = async () => {
    if (!cameraRef.current) return;
    const photo = await cameraRef.current.takePictureAsync({ quality: 0.6 });
    onCapture(photo);
  };

  useEffect(() => {
    if (visible && permission && !permission.granted) {
      requestPermission();
    }
  }, [visible, permission, requestPermission]);

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.scannerWrap}>
        {permission?.granted && (
          <CameraView ref={cameraRef} facing="back" style={StyleSheet.absoluteFill} />
        )}
        <View style={styles.scannerOverlay}>
          <View style={styles.scanFrame} />
          <Text style={styles.scanHint}>{hint}</Text>
        </View>
        <Pressable style={styles.captureBtn} onPress={capture}>
          <View style={styles.captureBtnInner} />
        </Pressable>
        <Pressable style={styles.cancelBtn} onPress={onClose}>
          <X size={20} color={colors.white} />
          <Text style={styles.cancelText}>Cancelar</Text>
        </Pressable>
      </View>
    </Modal>
  );
};

export const ScanScreen = () => {
  const [visionOpen, setVisionOpen] = useState(false);
  const [docOpen, setDocOpen] = useState(false);
  const [visionPhoto, setVisionPhoto] = useState(null);
  const [docPhoto, setDocPhoto] = useState(null);
  const [visionResult, setVisionResult] = useState(null);
  const [docResult, setDocResult] = useState(null);
  const vision = useAsync();
  const docs = useAsync();
  const visionHistory = useScanHistory('vision');
  const docHistory = useScanHistory('document');

  const handleVisionCapture = async (photo) => {
    setVisionOpen(false);
    setVisionPhoto(photo);
    setVisionResult(null);
    try {
      const res = await vision.run(() => anaApi.detectObjects(photo));
      setVisionResult(res.data);
      visionHistory.reload();
    } catch {
      // el error ya queda reflejado por useAsync
    }
  };

  const handleDocCapture = async (photo) => {
    setDocOpen(false);
    setDocPhoto(photo);
    setDocResult(null);
    try {
      const res = await docs.run(() => anaApi.readDocument(photo));
      setDocResult(res.data);
      docHistory.reload();
    } catch {
      // el error ya queda reflejado por useAsync
    }
  };

  return (
    <Screen>
      <ScreenHeader
        eyebrow="Herramientas de ANA"
        title="Escanear"
        description="Toma una foto de tu entorno para detectar riesgos, o de una receta para que ANA te la lea."
      />

      <View style={{ gap: spacing.lg }}>
        <Card>
          <View style={styles.cardHeader}>
            <CameraIcon size={22} color={colors.primary} strokeWidth={1.75} />
            <Text style={styles.cardTitle}>Detectar objetos y riesgos</Text>
          </View>
          <Text style={styles.cardDesc}>
            Fotografía la habitación para identificar objetos, riesgo de caídas, medicación visible o si estás solo.
          </Text>
          <Banner tone="error">{vision.error}</Banner>
          <Button title="Tomar foto" loading={vision.loading} onPress={() => setVisionOpen(true)} />

          {visionPhoto && <Image source={{ uri: visionPhoto.uri }} style={styles.preview} />}

          {visionResult && (
            <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
              <View style={styles.badgeRow}>
                {visionResult.fall_risk_detected && <Badge color={risk.alto}>Riesgo de caída</Badge>}
                {visionResult.is_alone && <Badge color={risk.medio}>Está solo</Badge>}
                {visionResult.medication_detected && <Badge soft>Medicación visible</Badge>}
              </View>
              <Text style={styles.resultText}>{visionResult.summary}</Text>
              {visionResult.objects?.map((obj, i) => (
                <View key={i} style={styles.objectRow}>
                  <Text style={styles.objectLabel}>{obj.description || obj.label}</Text>
                  <Text style={styles.objectConfidence}>{Math.round(obj.confidence * 100)}%</Text>
                </View>
              ))}
            </View>
          )}

          {visionHistory.scans.length > 0 && (
            <View style={styles.historyBlock}>
              <Text style={styles.historyTitle}>Historial reciente</Text>
              {visionHistory.scans.map((scan) => (
                <Text key={scan._id} style={styles.historyItem}>
                  {formatRelative(scan.createdAt)}: {scan.result?.summary}
                </Text>
              ))}
            </View>
          )}
        </Card>

        <Card>
          <View style={styles.cardHeader}>
            <FileText size={22} color={colors.navy} strokeWidth={1.75} />
            <Text style={styles.cardTitle}>Leer un documento</Text>
          </View>
          <Text style={styles.cardDesc}>
            Fotografía una receta o informe médico y ANA extrae el texto y los datos importantes.
          </Text>
          <Banner tone="error">{docs.error}</Banner>
          <Button title="Tomar foto" loading={docs.loading} onPress={() => setDocOpen(true)} />

          {docPhoto && <Image source={{ uri: docPhoto.uri }} style={styles.preview} />}

          {docResult && (
            <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
              <Text style={styles.resultText}>{docResult.summary}</Text>
              {docResult.entities?.length > 0 && (
                <View style={styles.badgeRow}>
                  {docResult.entities.map((entity, i) => (
                    <Badge key={i} soft>{entity}</Badge>
                  ))}
                </View>
              )}
              <ScrollView style={styles.textBox} nestedScrollEnabled>
                <Text style={styles.resultText}>{docResult.text}</Text>
              </ScrollView>
            </View>
          )}

          {docHistory.scans.length > 0 && (
            <View style={styles.historyBlock}>
              <Text style={styles.historyTitle}>Historial reciente</Text>
              {docHistory.scans.map((scan) => (
                <Text key={scan._id} style={styles.historyItem}>
                  {formatRelative(scan.createdAt)}: {scan.result?.summary}
                </Text>
              ))}
            </View>
          )}
        </Card>
      </View>

      <CaptureModal
        visible={visionOpen}
        onClose={() => setVisionOpen(false)}
        onCapture={handleVisionCapture}
        hint="Apunta la cámara a la habitación y toca el botón"
      />
      <CaptureModal
        visible={docOpen}
        onClose={() => setDocOpen(false)}
        onCapture={handleDocCapture}
        hint="Apunta la cámara al documento y toca el botón"
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xs },
  cardTitle: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink },
  cardDesc: { fontFamily: fonts.body, fontSize: 13, color: colors.inkSoft, marginBottom: spacing.md },
  preview: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginTop: spacing.md,
  },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  resultText: { fontFamily: fonts.body, fontSize: 13, color: colors.ink },
  objectRow: { flexDirection: 'row', justifyContent: 'space-between' },
  objectLabel: { fontFamily: fonts.body, fontSize: 12, color: colors.inkSoft },
  objectConfidence: { fontFamily: fonts.body, fontSize: 12, color: colors.inkSoft },
  textBox: { maxHeight: 160, borderRadius: 8, backgroundColor: colors.surfaceContainer, padding: spacing.sm },
  historyBlock: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.outline,
    gap: spacing.xs,
  },
  historyTitle: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.inkSoft, marginBottom: spacing.xs },
  historyItem: { fontFamily: fonts.body, fontSize: 12, color: colors.inkSoft },

  /* Capture modal */
  scannerWrap: { flex: 1, backgroundColor: '#000' },
  scannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  scanFrame: {
    width: 280,
    height: 280,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: colors.white,
  },
  scanHint: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.white,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },
  captureBtn: {
    position: 'absolute',
    bottom: 120,
    alignSelf: 'center',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureBtnInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.white,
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
