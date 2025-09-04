import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { Text, View } from '@/components/Themed';

export default function EventsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Eventos</Text>
      <Text style={styles.subtitle}>Gerencie os eventos da sua igreja</Text>
      
      <View style={styles.content}>
        <Text>Lista de eventos aparecerá aqui</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    opacity: 0.8,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});