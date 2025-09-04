import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Card } from '@/components/Card';

export default function AdminScreen() {
  const adminSections = [
    { id: 1, title: 'Usuários', description: 'Gerenciar usuários do sistema' },
    { id: 2, title: 'Notificações', description: 'Configurar notificações do sistema' },
    { id: 3, title: 'Relatórios', description: 'Gerar e visualizar relatórios' },
    { id: 4, title: 'Segurança', description: 'Configurações de segurança' },
    { id: 5, title: 'Backup', description: 'Backup e restauração de dados' },
    { id: 6, title: 'Sistema', description: 'Configurações do sistema' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Administração</Text>
      <Text style={styles.subtitle}>Configurações e gerenciamento do sistema</Text>
      
      <View style={styles.grid}>
        {adminSections.map((section) => (
          <Card key={section.id} style={styles.card}>
            <Text style={styles.cardTitle}>{section.title}</Text>
            <Text style={styles.cardDescription}>{section.description}</Text>
          </Card>
        ))}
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '100%',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    opacity: 0.8,
  },
});