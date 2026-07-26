import { StyleSheet, Text, View } from 'react-native';
import { Badge } from '../../../shared/components';
import { EMOTION_LABEL_ES, RISK_LABEL } from '../../../shared/constants/clinical';
import { colors, fonts, risk, spacing } from '../../../shared/constants/theme';

const RISK_COLOR = { bajo: risk.bajo, medio: risk.medio, alto: risk.alto, critico: risk.critico };

export const ChatBubble = ({ message }) => {
  const isAna = message.from === 'ana';
  const riskLevel = message.analysis?.riskLevel || message.analysis?.risk_level;

  return (
    <View style={[styles.bubble, isAna ? styles.ana : styles.user]}>
      <Text style={[styles.text, isAna && styles.textAna]}>{message.text}</Text>
      {isAna && message.analysis && (
        <View style={styles.meta}>
          <Badge soft color={colors.dusk}>
            {EMOTION_LABEL_ES[message.analysis.emotional_state] || message.analysis.emotional_state}
          </Badge>
          {riskLevel && (
            <Badge color={RISK_COLOR[riskLevel]}>Riesgo {RISK_LABEL[riskLevel]}</Badge>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '82%',
    padding: spacing.md,
    borderRadius: 18,
    marginBottom: spacing.sm,
  },
  user: {
    backgroundColor: colors.dusk,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  ana: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  text: {
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.parchment,
    lineHeight: 22,
  },
  textAna: {
    color: colors.ink,
  },
  meta: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
    flexWrap: 'wrap',
  },
});
