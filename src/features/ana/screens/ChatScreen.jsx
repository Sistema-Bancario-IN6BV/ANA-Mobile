import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { BarChart2, CalendarDays, HeartPulse, MessageCircle, Mic, Send, Square, Volume2 } from 'lucide-react-native';
import { Banner, EmptyState } from '../../../shared/components';
import { colors, fonts, radius, spacing } from '../../../shared/constants/theme';
import { useChat } from '../hooks/useChat';
import { useVoice } from '../hooks/useVoice';
import { ChatBubble } from '../components/ChatBubble';

const md = colors.md;

const SUGGESTIONS = [
  { Icon: BarChart2,    label: 'Registrar glucosa' },
  { Icon: HeartPulse,   label: 'Presión arterial' },
  { Icon: MessageCircle, label: '¿Cómo me siento?' },
  { Icon: CalendarDays,  label: 'Mi próxima cita' },
];

const MIC_ICON = {
  idle:      Mic,
  recording: Square,
  speaking:  Volume2,
};

// Waveform animada — barras estáticas que cambian de alto según estado
const Waveform = ({ active }) => (
  <View style={wave.row}>
    {[3, 6, 9, 12, 9, 6, 3, 6, 9, 12].map((h, i) => (
      <View key={i} style={[wave.bar, { height: active ? h * 3 + 4 : 5 }]} />
    ))}
  </View>
);
const wave = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bar: { width: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.75)' },
});

const MIC_BG = {
  idle:       md.primaryContainer,
  recording:  '#dc2626',
  processing: md.primaryContainer,
  speaking:   '#1d4ed8',
};
const MIC_LABEL = {
  idle:       'Toca para hablar',
  recording:  'Toca para enviar',
  processing: 'Procesando…',
  speaking:   'Ana está hablando…',
};

export const ChatScreen = () => {
  const { messages, send, addVoiceMessages, loading: textLoading, error: textError } = useChat();
  const [text, setText] = useState('');
  const listRef = useRef(null);

  const { phase, toggle, error: voiceError } = useVoice({
    onMessage: useCallback(
      ({ user, ana, emotion, risk }) => {
        addVoiceMessages(user, ana, { emotional_state: emotion, risk_level: risk });
        setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 80);
      },
      [addVoiceMessages]
    ),
  });

  const loading = textLoading || phase === 'processing';
  const active  = phase === 'recording' || phase === 'speaking' || textLoading;
  const error   = voiceError || textError;

  const onSend = () => {
    if (!text.trim() || loading) return;
    send(text.trim());
    setText('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 80);
  };

  const PhaseIcon = MIC_ICON[phase] ?? Mic;

  return (
    <SafeAreaView style={s.safe}>

      {/* Header verde con micrófono */}
      <View style={s.header}>
        <Waveform active={active} />

        {/* Botón grande único de micrófono */}
        <Pressable
          style={[s.micBtn, { backgroundColor: MIC_BG[phase] }]}
          onPress={toggle}
          disabled={phase === 'processing'}
          accessibilityLabel={MIC_LABEL[phase]}
          accessibilityRole="button"
        >
          {phase === 'processing'
            ? <ActivityIndicator color="#fff" size="large" />
            : <PhaseIcon size={36} color="#fff" strokeWidth={1.75} />}
        </Pressable>

        <Text style={s.micLabel}>{MIC_LABEL[phase]}</Text>

        {/* Chips de sugerencias */}
        <View style={s.chips}>
          {SUGGESTIONS.map((sg) => (
            <Pressable
              key={sg.label}
              style={s.chip}
              onPress={() => send(sg.label)}
              disabled={loading}
            >
              <sg.Icon size={14} color="#fff" strokeWidth={2} />
              <Text style={s.chipText}>{sg.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {error && <Banner tone="error">{error}</Banner>}

      {/* Historial de mensajes */}
      <KeyboardAvoidingView
        style={s.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ChatBubble message={item} />}
          contentContainerStyle={s.list}
          ListEmptyComponent={
            <EmptyState
              title="Empieza la conversación"
              description="Toca el micrófono o escribe para hablar con Ana."
            />
          }
        />

        {/* Compositor de texto */}
        <View style={s.composer}>
          <TextInput
            style={s.input}
            value={text}
            onChangeText={setText}
            placeholder="O escribe aquí…"
            placeholderTextColor={md.outline}
            multiline
          />
          <Pressable style={s.send} onPress={onSend} disabled={loading}>
            {textLoading
              ? <ActivityIndicator color={md.onPrimaryContainer} size="small" />
              : <Send size={18} color={md.onPrimaryContainer} strokeWidth={2} />}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: md.background },
  flex: { flex: 1 },

  /* Header */
  header: {
    paddingTop:        spacing.xl,
    paddingBottom:     spacing.lg,
    paddingHorizontal: spacing.lg,
    alignItems:        'center',
    gap:               spacing.md,
    backgroundColor:   '#004d35',
  },

  /* Botón micrófono */
  micBtn: {
    width:          88,
    height:         88,
    borderRadius:   44,
    alignItems:     'center',
    justifyContent: 'center',
    shadowColor:    '#000',
    shadowOpacity:  0.3,
    shadowRadius:   12,
    shadowOffset:   { width: 0, height: 6 },
    elevation:      8,
  },
  micLabel: {
    fontFamily:    fonts.bodyBold,
    fontSize:      15,
    color:         'rgba(255,255,255,0.9)',
    letterSpacing: 0.3,
    textAlign:     'center',
  },

  /* Chips */
  chips: {
    flexDirection:  'row',
    flexWrap:       'wrap',
    justifyContent: 'center',
    gap:            spacing.sm,
    marginTop:      4,
  },
  chip: {
    flexDirection:    'row',
    alignItems:       'center',
    gap:              4,
    paddingHorizontal: spacing.md,
    paddingVertical:   8,
    borderRadius:     999,
    backgroundColor:  'rgba(255,255,255,0.13)',
    borderWidth:      1,
    borderColor:      'rgba(255,255,255,0.22)',
  },
  chipText: { fontFamily: fonts.bodyBold, fontSize: 12, color: '#fff' },

  /* Mensajes */
  list: { padding: spacing.lg, flexGrow: 1 },

  /* Compositor */
  composer: {
    flexDirection:   'row',
    alignItems:      'flex-end',
    gap:             spacing.sm,
    padding:         spacing.lg,
    borderTopWidth:  1,
    borderTopColor:  md.outlineVariant,
    backgroundColor: md.background,
  },
  input: {
    flex:              1,
    minHeight:         48,
    maxHeight:         120,
    borderRadius:      radius.lg,
    borderWidth:       1.5,
    borderColor:       md.outlineVariant,
    paddingHorizontal: spacing.lg,
    paddingVertical:   spacing.sm,
    fontFamily:        fonts.body,
    fontSize:          16,
    backgroundColor:   md.surfaceContainerLowest,
    color:             md.onSurface,
  },
  send: {
    width:          48,
    height:         48,
    borderRadius:   24,
    backgroundColor: md.primaryContainer,
    alignItems:     'center',
    justifyContent: 'center',
  },
});
