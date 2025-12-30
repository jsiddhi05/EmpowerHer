import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to EmpowerHer 💜</Text>
      <Text style={styles.subtitle}>Safety • Support • Strength</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#c0b2e0e9',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#6A1B9A',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
});
