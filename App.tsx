import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import Mapa from './components/Mapa';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Mapa />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});