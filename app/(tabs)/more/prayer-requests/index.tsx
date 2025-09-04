import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, TextInput } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function PrayerRequestsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const prayerRequests = [
    { 
      id: 1, 
      requester: "João Silva", 
      request: "Por cura de minha esposa que está doente",
      date: "05 Set, 2025",
      status: "Em oração",
      urgency: "Alta"
    },
    { 
      id: 2, 
      requester: "Maria Souza", 
      request: "Por emprego e provisão financeira",
      date: "04 Set, 2025",
      status: "Respondida",
      urgency: "Média"
    },
    { 
      id: 3, 
      requester: "Carlos Oliveira", 
      request: "Por sabedoria nas decisões importantes",
      date: "03 Set, 2025",
      status: "Em oração",
      urgency: "Baixa"
    },
    { 
      id: 4, 
      requester: "Ana Costa", 
      request: "Pelo casamento de meu filho",
      date: "02 Set, 2025",
      status: "Em oração",
      urgency: "Média"
    },
  ];

  const filteredRequests = prayerRequests.filter(request => 
    request.requester.toLowerCase().includes(searchQuery.toLowerCase()) ||
    request.request.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Pedidos de Oração</Text>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
          <TextInput
            style={[styles.searchInput, { color: isDarkMode ? '#f9fafb' : '#111827' }]}
            placeholder="Buscar pedidos..."
            placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Button title="Novo" variant="primary" style={styles.addButton} />
      </View>
      
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>24</Text>
          <Text style={styles.statLabel}>Total</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>18</Text>
          <Text style={styles.statLabel}>Em oração</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>6</Text>
          <Text style={styles.statLabel}>Respondidos</Text>
        </Card>
      </View>
      
      <View style={styles.requestsList}>
        {filteredRequests.map((request) => (
          <Card key={request.id} style={styles.requestCard}>
            <View style={styles.requestHeader}>
              <View>
                <Text style={styles.requesterName}>{request.requester}</Text>
                <Text style={styles.requestDate}>{request.date}</Text>
              </View>
              <View style={[
                styles.urgencyBadge, 
                request.urgency === 'Alta' ? styles.highUrgency : 
                request.urgency === 'Média' ? styles.mediumUrgency : styles.lowUrgency
              ]}>
                <Text style={styles.urgencyText}>{request.urgency}</Text>
              </View>
            </View>
            
            <Text style={styles.requestText}>{request.request}</Text>
            
            <View style={styles.requestFooter}>
              <View style={[
                styles.statusBadge, 
                request.status === 'Respondida' ? styles.answeredStatus : styles.inPrayerStatus
              ]}>
                <Text style={styles.statusText}>{request.status}</Text>
              </View>
              <View style={styles.requestActions}>
                <Button title="Orar" variant="outline" style={styles.actionButton} />
                <Button title="Responder" variant="primary" style={styles.actionButton} />
              </View>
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
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  addButton: {
    paddingHorizontal: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    opacity: 0.8,
  },
  requestsList: {
    marginBottom: 16,
  },
  requestCard: {
    marginBottom: 16,
    padding: 16,
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  requesterName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  requestDate: {
    fontSize: 12,
    opacity: 0.6,
  },
  urgencyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  highUrgency: {
    backgroundColor: '#fee2e2',
  },
  mediumUrgency: {
    backgroundColor: '#ffedd5',
  },
  lowUrgency: {
    backgroundColor: '#dcfce7',
  },
  urgencyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  requestText: {
    fontSize: 16,
    marginBottom: 16,
    lineHeight: 24,
  },
  requestFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  answeredStatus: {
    backgroundColor: '#dcfce7',
  },
  inPrayerStatus: {
    backgroundColor: '#dbeafe',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  requestActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginLeft: 8,
    paddingHorizontal: 16,
  },
});