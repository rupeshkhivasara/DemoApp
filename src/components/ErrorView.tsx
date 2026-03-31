import { Button, StyleSheet, Text, View } from 'react-native';

export function ErrorView({ message, onRetry }: any) {
  return (
    <View style={styles.container}>
      <Text>{message}</Text>
      <Button title="Retry" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
