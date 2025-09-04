import React from 'react';
import { StyleSheet, ScrollView, View, Image } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Button } from '@/components/Button';

export default function HomeScreen() {
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  // Mock data for dashboard
  const stats = [
    { 
      title: "Membros Ativos", 
      value: "1,240", 
      change: "+12%", 
      icon: "users",
      trend: "up"
    },
    { 
      title: "Eventos", 
      value: "8", 
      change: "+2", 
      icon: "calendar",
      trend: "up"
    },
    { 
      title: "Dízimos", 
      value: "R$ 24.500", 
      change: "+8%", 
      icon: "money",
      trend: "up"
    },
    { 
      title: "Ministérios", 
      value: "12", 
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
    },
    { 
      id: 2, 
      name: "Reunião de Líderes", 
      date: "12 Set, 19:30", 
      attendees: 25,
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, Pastor!</Text>
          <Text style={styles.welcome}>Bem-vindo ao Church Mobile</Text>
        </View>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar} />
        </View>
      </View>

      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <Card key={index} style={styles.statCard}>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statTitle}>{stat.title}</Text>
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
      
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Atividades Recentes</Text>
          <Text style={styles.seeAll}>Ver tudo</Text>
        </View>
        {recentActivities.map((activity) => (
          <Card key={activity.id} style={styles.activityCard}>
            <View style={styles.activityHeader}>
              <View style={styles.activityAvatar} />
              <View style={styles.activityInfo}>
                <Text style={styles.activityName}>{activity.name}</Text>
                <Text style={styles.activityAction}>{activity.action}</Text>
              </View>
            </View>
            <Text style={styles.activityTime}>{activity.time}</Text>
          </Card>
        ))}
      </View>
      
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Próximos Eventos</Text>
          <Text style={styles.seeAll}>Ver tudo</Text>
        </View>
        {upcomingEvents.map((event) => (
          <Card key={event.id} style={styles.eventCard}>
            <Text style={styles.eventName}>{event.name}</Text>
            <View style={styles.eventInfo}>
              <Text style={styles.eventDate}>{event.date}</Text>
              <Text style={styles.eventAttendees}>{event.attendees} participantes</Text>
            </View>
            <Button title="Participar" variant="primary" style={styles.eventButton} />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  welcome: {
    fontSize: 16,
    opacity: 0.8,
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#9ca3af',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    marginBottom: 16,
    padding: 16,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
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
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  seeAll: {
    color: '#3b82f6',
    fontWeight: '600',
  },
  activityCard: {
    marginBottom: 12,
    padding: 16,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  activityAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e5e7eb',
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityName: {
    fontWeight: '600',
    fontSize: 16,
  },
  activityAction: {
    fontSize: 14,
    opacity: 0.8,
  },
  activityTime: {
    fontSize: 12,
    opacity: 0.6,
  },
  eventCard: {
    marginBottom: 12,
    padding: 16,
  },
  eventName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  eventInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  eventDate: {
    fontSize: 14,
    opacity: 0.8,
  },
  eventAttendees: {
    fontSize: 14,
    opacity: 0.8,
  },
  eventButton: {
    alignSelf: 'flex-start',
  },
});