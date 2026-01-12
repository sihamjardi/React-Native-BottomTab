import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function LoginScreen(): React.JSX.Element {
  return (
    <View style={styles.screen}>
      <Text style={styles.bigTitle}>Welcome to the app</Text>
      <Text style={styles.smallText}>Login to continue</Text>

      <TextInput placeholder="email" placeholderTextColor="#AFAFAF" style={styles.input} />
      <TextInput placeholder="password" placeholderTextColor="#AFAFAF" secureTextEntry style={styles.input} />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Log in</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#2E2E2E', // fond sombre
  },
  bigTitle: {
    fontSize: 26,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    fontWeight: '300',
  },
  smallText: {
    fontSize: 16,
    color: '#D9D9D9',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#EDEDED',
    height: 48,
    borderRadius: 4,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#E7A38D', // bouton "peach" comme l’image
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  buttonText: { fontSize: 18, color: '#000000' },
});
