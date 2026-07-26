import { httpClient } from './httpClient';

export const anaApi = {
  analyzeText: (text) => httpClient.post('/ana/analyze', { text }).then((r) => r.data),

  // Voice → JSON (transcription + analysis + ANA text response)
  analyzeVoice: (uri) => {
    const form = new FormData();
    form.append('audio', { uri, name: 'audio.m4a', type: 'audio/m4a' });
    return httpClient
      .post('/ana/voice', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => r.data);
  },

  // Voice → JSON with ANA text response (mobile uses expo-speech for TTS)
  // Returns { transcription, response, language, emotion, risk } | null
  analyzeVoiceAndRespond: async (uri) => {
    const form = new FormData();
    form.append('audio', { uri, name: 'audio.m4a', type: 'audio/m4a' });
    const resp = await httpClient.post('/ana/voice', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    const d = resp.data;
    if (!d?.data?.wake_word_detected) return null;
    return {
      transcription: d.data.transcription  || '',
      response:      d.data.response        || '',
      language:      d.data.language        || 'es',
      emotion:       d.data.analysis?.emotion    || 'neutral',
      risk:          d.data.analysis?.risk_level || 'bajo',
    };
  },

  // Visión → detecta objetos/riesgos (caídas, soledad, medicación) en una foto
  detectObjects: (photo) => {
    const form = new FormData();
    form.append('file', { uri: photo.uri, name: 'scene.jpg', type: 'image/jpeg' });
    return httpClient
      .post('/ana/vision/detect', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => r.data);
  },

  // Documentos → OCR + entidades de salud de una foto de receta/informe
  readDocument: (photo) => {
    const form = new FormData();
    form.append('file', { uri: photo.uri, name: 'document.jpg', type: 'image/jpeg' });
    return httpClient
      .post('/ana/documents/read', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => r.data);
  },

  getScans: (type, limit = 5, skip = 0) =>
    httpClient.get('/ana/scans', { params: { type, limit, skip } }).then((r) => r.data),

  getWeeklySummary: () => httpClient.get('/ana/summary').then((r) => r.data),
  getHistory: (limit = 20, skip = 0) =>
    httpClient.get('/ana/history', { params: { limit, skip } }).then((r) => r.data),
  getById: (id) => httpClient.get(`/ana/${id}`).then((r) => r.data),
  delete: (id) => httpClient.delete(`/ana/${id}`).then((r) => r.data),
  getEmotionsStats: () => httpClient.get('/ana/stats/emotions').then((r) => r.data),
};
