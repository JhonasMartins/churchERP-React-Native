import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, TextInput } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function MinistriesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const ministries = [
    { 
      id: 1, 
      name: "Ministério de Música", 
      leader: "Carlos Oliveira",
      members: 18,
      description: "Responsável pelas músicas nos cultos e eventos"
    },
    { 
      id: 2, 
      name: "Ministério de Louvor", 
      leader: "Ana Costa",
      members: 12,
      description: "Ministério de adoração e louvor"
    },
    { 
      id: 3, 
      name: "Ministério Infantil", 
      leader: "Joana Silva",
      members: 25,
      description: "Cuidado e ensino das crianças"
    },
    { 
      id: 4, 
      name: "Ministério de Oração", 
      leader: "Maria Souza",
      members: 30,
      description: "Intercessão e oração pela igreja"
    },
  ];

  const filteredMinistries = ministries.filter(ministry => 
    ministry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ministry.leader.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Ministérios</Text>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
          <TextInput
            style={[styles.searchInput, { color: isDarkMode ? '#f9fafb' : '#111827' }]}
            placeholder="Buscar ministérios..."
            placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Button title="Criar" variant="primary" style={styles.addButton} />
      </View>
      
      <View style={styles.ministriesList}>
        {filteredMinistries.map((ministry) => (
          <Card key={ministry.id} style={styles.ministryCard}>
            <Text style={styles.ministryName}>{ministry.name}</Text>
            <Text style={styles.ministryDescription}>{ministry.description}</Text>
            <View style={styles.ministryInfo}>
              <View style={styles.infoRow}>
                <FontAwesome name="user" size={16} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Text style={styles.infoText}>Líder: {ministry.leader}</Text>
              </View>
              <View style={styles.infoRow}>
                <FontAwesome name="users" size={16} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Text style={styles.infoText}>{ministry.members} membros</Text>
              </View>
            </View>
            <View style={styles.ministryActions}>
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
  ministriesList: {
    marginBottom: 16,
  },
  ministryCard: {
    marginBottom: 16,
    padding: 16,
  },
  ministryName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  ministryDescription: {
    fontSize: 14,
    marginBottom: 12,
    opacity: 0.8,
  },
  ministryInfo: {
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
  ministryActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 8,
    paddingHorizontal: 16,
  },
});