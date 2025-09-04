import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, TextInput } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function GroupsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const groups = [
    { 
      id: 1, 
      name: "Grupo de Oração", 
      leader: "Maria Souza",
      members: 24,
      meeting: "Quartas, 19:00",
      location: "Sala 3"
    },
    { 
      id: 2, 
      name: "Ministério de Música", 
      leader: "Carlos Oliveira",
      members: 18,
      meeting: "Sábados, 15:00",
      location: "Auditório"
    },
    { 
      id: 3, 
      name: "Grupo de Jovens", 
      leader: "Ana Costa",
      members: 32,
      meeting: "Sextas, 20:00",
      location: "Sala de Jovens"
    },
    { 
      id: 4, 
      name: "Grupo de Casais", 
      leader: "Pedro Santos",
      members: 15,
      meeting: "Domingos, 16:00",
      location: "Sala 5"
    },
  ];

  const filteredGroups = groups.filter(group => 
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.leader.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Grupos</Text>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
          <TextInput
            style={[styles.searchInput, { color: isDarkMode ? '#f9fafb' : '#111827' }]}
            placeholder="Buscar grupos..."
            placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Button title="Criar" variant="primary" style={styles.addButton} />
      </View>
      
      <View style={styles.groupsList}>
        {filteredGroups.map((group) => (
          <Card key={group.id} style={styles.groupCard}>
            <Text style={styles.groupName}>{group.name}</Text>
            <View style={styles.groupInfo}>
              <View style={styles.infoRow}>
                <FontAwesome name="user" size={16} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Text style={styles.infoText}>Líder: {group.leader}</Text>
              </View>
              <View style={styles.infoRow}>
                <FontAwesome name="users" size={16} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Text style={styles.infoText}>{group.members} membros</Text>
              </View>
              <View style={styles.infoRow}>
                <FontAwesome name="clock-o" size={16} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Text style={styles.infoText}>{group.meeting}</Text>
              </View>
              <View style={styles.infoRow}>
                <FontAwesome name="map-marker" size={16} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Text style={styles.infoText}>{group.location}</Text>
              </View>
            </View>
            <View style={styles.groupActions}>
              <Button title="Ver Detalhes" variant="outline" style={styles.actionButton} />
              <Button title="Participar" variant="primary" style={styles.actionButton} />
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
  groupsList: {
    marginBottom: 16,
  },
  groupCard: {
    marginBottom: 16,
    padding: 16,
  },
  groupName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  groupInfo: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    marginLeft: 8,
    fontSize: 14,
  },
  groupActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 8,
    paddingHorizontal: 16,
  },
});