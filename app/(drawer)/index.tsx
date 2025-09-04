import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { useThemeColor } from '@/hooks/useThemeColor';

export default function DashboardScreen() {
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  // Mock data for dashboard
  const stats = [
    { 
      title: "Membros Ativos", 
      value: "1,240", 
      description: "Membros ativos na igreja",
      change: "+12%", 
      icon: "users",
      trend: "up"
    },
    { 
      title: "Eventos este mês", 
      value: "8", 
      description: "Eventos programados para este mês",
      change: "+2", 
      icon: "calendar",
      trend: "up"
    },
    { 
      title: "Dízimos este mês", 
      value: "R$ 24.500", 
      description: "Total de dízimos recebidos",
      change: "+8%", 
      icon: "money",
      trend: "up"
    },
    { 
      title: "Ministérios", 
      value: "12", 
      description: "Ministérios ativos",
      change: "ativos", 
      icon: "book",
      trend: "neutral"
    },
  ];

  const recentActivities = [
    { 
      id: 1, 
      name: "João Silva", 
      action: "fez um novo dízimo", 
      time: "2 horas atrás", 
      type: "finance" 
    },
    { 
      id: 2, 
      name: "Maria Souza", 
      action: "se cadastrou como membro", 
      time: "5 horas atrás", 
      type: "member" 
    },
    { 
      id: 3, 
      name: "Carlos Oliveira", 
      action: "participou do evento", 
      time: "1 dia atrás", 
      type: "event" 
    },
  ];

  const upcomingEvents = [
    { 
      id: 1, 
      name: "Culto de Domingo", 
      date: "10 Set, 18:00", 
      attendees: 120,
      location: "Templo Principal"
    },
    { 
      id: 2, 
      name: "Reunião de Líderes", 
      date: "12 Set, 19:30", 
      attendees: 25,
      location: "Sala de Reuniões"
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Visão geral da sua igreja</Text>
      
      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <Card key={index} style={styles.statCard}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statTitle}>{stat.title}</Text>
            <Text style={styles.statDescription}>{stat.description}</Text>
            <Text style={[
              styles.statChange, 
              stat.trend === 'up' && styles.positiveChange,
              stat.trend === 'down' && styles.negativeChange
            ]}>
              {stat.change}
            </Text>
          </Card>
        ))}
      </View>
      
      <View style={styles.row}>
        <Card style={[styles.halfCard, styles.activityCard]}>
          <Text style={styles.cardTitle}>Atividades Recentes</Text>
          {recentActivities.map((activity) => (
            <View key={activity.id} style={styles.activityItem}>
              <Text style={styles.activityName}>{activity.name}</Text>
              <Text style={styles.activityAction}>{activity.action}</Text>
              <Text style={styles.activityTime}>{activity.time}</Text>
            </View>
          ))}
        </Card>
        
        <Card style={[styles.halfCard, styles.eventCard]}>
          <Text style={styles.cardTitle}>Próximos Eventos</Text>
          {upcomingEvents.map((event) => (
            <View key={event.id} style={styles.eventItem}>
              <Text style={styles.eventName}>{event.name}</Text>
              <Text style={styles.eventDate}>{event.date}</Text>
              <Text style={styles.eventLocation}>{event.location}</Text>
            </View>
          ))}
        </Card>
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
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    marginBottom: 16,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statDescription: {
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.7,
  },
  statChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  positiveChange: {
    color: '#10B981', // green-500
  },
  negativeChange: {
    color: '#EF4444', // red-500
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfCard: {
    width: '48%',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  activityCard: {
    marginBottom: 16,
  },
  activityItem: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  activityName: {
    fontWeight: '600',
  },
  activityAction: {
    fontSize: 14,
    marginVertical: 4,
  },
  activityTime: {
    fontSize: 12,
    opacity: 0.7,
  },
  eventCard: {
    marginBottom: 16,
  },
  eventItem: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  eventName: {
    fontWeight: '600',
  },
  eventDate: {
    fontSize: 14,
    marginVertical: 4,
  },
  eventLocation: {
    fontSize: 12,
    opacity: 0.7,
  },
});