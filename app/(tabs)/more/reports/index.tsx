import React, { useState } from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function ReportsScreen() {
  const [timeRange, setTimeRange] = useState('month');
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const reportTypes = [
    { 
      id: 1, 
      title: "Relatório de Membros", 
      description: "Membros ativos, inativos e visitantes",
      icon: "users"
    },
    { 
      id: 2, 
      title: "Relatório Financeiro", 
      description: "Dízimos, ofertas e despesas",
      icon: "money"
    },
    { 
      id: 3, 
      title: "Relatório de Eventos", 
      description: "Participação e frequência em eventos",
      icon: "calendar"
    },
    { 
      id: 4, 
      title: "Relatório de Ministérios", 
      description: "Participação nos ministérios",
      icon: "book"
    },
    { 
      id: 5, 
      title: "Relatório de Voluntários", 
      description: "Horas e atividades de voluntários",
      icon: "hand-paper-o"
    },
    { 
      id: 6, 
      title: "Relatório de Doações", 
      description: "Histórico de doações recebidas",
      icon: "gift"
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Relatórios</Text>
      <Text style={styles.subtitle}>Gerar e visualizar relatórios do sistema</Text>
      
      <View style={styles.timeRangeContainer}>
        {['week', 'month', 'year'].map((range) => (
          <Button
            key={range}
            title={range === 'week' ? 'Semana' : range === 'month' ? 'Mês' : 'Ano'}
            variant={timeRange === range ? 'primary' : 'outline'}
            style={[
              styles.timeRangeButton,
              timeRange === range && styles.activeTimeRangeButton
            ]}
            onPress={() => setTimeRange(range)}
          />
        ))}
      </View>
      
      <View style={styles.reportsGrid}>
        {reportTypes.map((report) => (
          <Card key={report.id} style={styles.reportCard}>
            <View style={styles.reportIconContainer}>
              <FontAwesome name={report.icon as any} size={24} color="#3b82f6" />
            </View>
            <Text style={styles.reportTitle}>{report.title}</Text>
            <Text style={styles.reportDescription}>{report.description}</Text>
            <View style={styles.reportActions}>
              <Button title="Visualizar" variant="outline" style={styles.actionButton} />
              <Button title="Exportar" variant="primary" style={styles.actionButton} />
            </View>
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
    marginBottom: 24,
    opacity: 0.8,
  },
  timeRangeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timeRangeButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 8,
  },
  activeTimeRangeButton: {
    // Inherits primary button styles
  },
  reportsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  reportCard: {
    width: '100%',
    marginBottom: 16,
    padding: 16,
    alignItems: 'center',
  },
  reportIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  reportDescription: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
    opacity: 0.8,
  },
  reportActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
});