import { useCallback, useRef, useState } from 'react';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import { anaApi } from '../../../shared/api';

const SPEECH_LANG = {
  es: 'es-ES', en: 'en-US', pt: 'pt-BR',
  fr: 'fr-FR', de: 'de-DE', it: 'it-IT',
};

export const useVoice = ({ onMessage } = {}) => {
  const [phase, setPhase] = useState('idle');
  const [error, setError] = useState(null);
  const recRef = useRef(null); // current Audio.Recording instance

  // Limpia cualquier recording existente antes de crear uno nuevo
  const _cleanup = async () => {
    if (recRef.current) {
      try { await recRef.current.stopAndUnloadAsync(); } catch {}
      recRef.current = null;
    }
    try { await Audio.setAudioModeAsync({ allowsRecordingIOS: false }); } catch {}
  };

  const start = useCallback(async () => {
    setError(null);
    await _cleanup(); // garantiza que no quede ningún recording huérfano

    const { granted } = await Audio.requestPermissionsAsync();
    if (!granted) {
      setError('Se necesita permiso para usar el micrófono');
      return;
    }

    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS:   true,
        playsInSilentModeIOS: true,
      });

      const rec = new Audio.Recording();
      await rec.prepareToRecordAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
      await rec.startAsync();
      recRef.current = rec;
      setPhase('recording');
    } catch (err) {
      setError(err.message || 'Error al iniciar grabación');
      setPhase('idle');
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const stop = useCallback(async () => {
    const rec = recRef.current;
    if (!rec) return;

    try {
      await rec.stopAndUnloadAsync();
      const uri = rec.getURI();
      recRef.current = null;
      await Audio.setAudioModeAsync({ allowsRecordingIOS: false });

      if (!uri) { setPhase('idle'); return; }
      await _send(uri);
    } catch (err) {
      await _cleanup();
      setError(err.message || 'Error al detener grabación');
      setPhase('idle');
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function _send(uri) {
    setPhase('processing');
    try {
      const result = await anaApi.analyzeVoiceAndRespond(uri);
      if (!result) { setPhase('idle'); return; }

      onMessage?.({
        user:    result.transcription,
        ana:     result.response,
        emotion: result.emotion,
        risk:    result.risk,
      });

      if (result.response) {
        setPhase('speaking');
        const lang = SPEECH_LANG[result.language] || 'es-ES';
        Speech.speak(result.response, {
          language: lang,
          onDone:  () => setPhase('idle'),
          onError: () => setPhase('idle'),
        });
      } else {
        setPhase('idle');
      }
    } catch (err) {
      setError(err.message || 'Error al procesar la voz');
      setPhase('idle');
    }
  }

  const toggle = useCallback(() => {
    if (phase === 'idle')      start();
    else if (phase === 'recording') stop();
    else if (phase === 'speaking')  { Speech.stop(); setPhase('idle'); }
  }, [phase, start, stop]);

  return { phase, toggle, error, setError };
};
