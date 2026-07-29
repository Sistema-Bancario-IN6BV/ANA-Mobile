import { SafeAreaView, ScrollView, View } from 'react-native';

export const Screen = ({ children, scroll = true, padded = true, style }) => {
  const Container = scroll ? ScrollView : View;
  const containerProps = scroll
    ? {
        contentContainerStyle: [{ flexGrow: 1, ...(padded ? { padding: 20 } : {}) }, style],
        keyboardShouldPersistTaps: 'handled',
        showsVerticalScrollIndicator: false,
      }
    : { style: [{ flex: 1, ...(padded ? { padding: 20 } : {}) }, style] };

  return (
    <SafeAreaView className="flex-1 bg-parchment">
      <Container {...containerProps}>{children}</Container>
    </SafeAreaView>
  );
};
