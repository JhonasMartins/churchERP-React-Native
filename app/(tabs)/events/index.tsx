import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, TextInput } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function EventsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const events = [
    { 
      id: 1, 
      name: "Culto de Domingo", 
      date: "10 Set, 2025", 
      time: "18:00",
      location: "Templo Principal",
      attendees: 120,
      type: "Culto"
    },
    { 
      id: 2, 
      name: "Reunião de Líderes", 
      date: "12 Set, 2025", 
      time: "19:30",
      location: "Sala de Reuniões",
      attendees: 25,
      type: "Reunião"
    },
    { 
      id: 3, 
      name: "Batismo", 
      date: "15 Set, 2025", 
      time: "17:00",
      location: "Piscina de Batismo",
      attendees: 8,
      type: "Batismo"
    },
    { 
      id: 4, 
      name: "Culto de Oração", 
      date: "17 Set, 2025", 
      time: "20:00",
      location: "Sala de Oração",
      attendees: 45,
      type: "Oração"
    },
  ];

  const filteredEvents = events.filter(event => 
    event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Eventos</Text>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
          <TextInput
            style={[styles.searchInput, { color: isDarkMode ? '#f9fafb' : '#111827' }]}
            placeholder="Buscar eventos..."
            placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Button title="Criar" variant="primary" style={styles.addButton} />
      </View>
      
      <View style={styles.eventsList}>
        {filteredEvents.map((event) => (
          <Card key={event.id} style={styles.eventCard}>
            <View style={styles.eventHeader}>
              <View style={styles.eventTypeBadge}>
                <Text style={styles.eventTypeText}>{event.type}</Text>
              </View>
              <Text style={styles.eventDate}>{event.date}</Text>
            </View>
            <Text style={styles.eventName}>{event.name}</Text>
            <View style={styles.eventDetails}>
              <View style={styles.eventInfo}>
                <FontAwesome name="clock-o" size={16} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Text style={styles.eventTime}>{event.time}</Text>
              </View>
              <View style={styles.eventInfo}>
                <FontAwesome name="map-marker" size={16} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Text style={styles.eventLocation}>{event.location}</Text>
              </View>
            </View>
            <View style={styles.eventFooter}>
              <Text style={styles.eventAttendees}>{event.attendees} participantes</Text>
              <Button title="Participar" variant="primary" style={styles.eventButton} />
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
  eventsList: {
    marginBottom: 16,
  },
  eventCard: {
    marginBottom: 16,
    padding: 16,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  eventTypeBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  eventTypeText: {
    color: '#1d4ed8',
    fontWeight: '600',
    fontSize: 12,
  },
  eventDate: {
    fontSize: 14,
    opacity: 0.8,
  },
  eventName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  eventDetails: {
    marginBottom: 16,
  },
  eventInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventTime: {
    marginLeft: 8,
    fontSize: 14,
  },
  eventLocation: {
    marginLeft: 8,
    fontSize: 14,
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventAttendees: {
    fontSize: 14,
    opacity: 0.8,
  },
  eventButton: {
    paddingHorizontal: 16,
  },
});