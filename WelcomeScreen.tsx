import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function WelcomeScreen(): React.JSX.Element {
  return (
    <View style={styles.screen}>
      <Text style={styles.bigTitle}>Hello there</Text>

      <Text style={styles.paragraph}>
        This app provides easy access to main screens of the application for a direct, user-friendly experience.
      </Text>

      <Text style={styles.paragraph}>Feel free to explore!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#2E2E2E',
  },
  bigTitle: {
    fontSize: 30,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 18,
    fontWeight: '300',
  },
  paragraph: {
    fontSize: 16,
    color: '#D9D9D9',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 14,
  },
});
