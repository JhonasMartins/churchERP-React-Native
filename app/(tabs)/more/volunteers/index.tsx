import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, TextInput } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function VolunteersScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const volunteers = [
    { 
      id: 1, 
      name: "João Silva", 
      email: "joao@igreja.com",
      phone: "(11) 99999-9999",
      skills: ["Som", "Iluminação"],
      availability: "Finais de semana",
      status: "Ativo"
    },
    { 
      id: 2, 
      name: "Maria Souza", 
      email: "maria@igreja.com",
      phone: "(11) 88888-8888",
      skills: ["Organização", "Recepção"],
      availability: "Domingos",
      status: "Ativo"
    },
    { 
      id: 3, 
      name: "Carlos Oliveira", 
      email: "carlos@igreja.com",
      phone: "(11) 77777-7777",
      skills: ["Manutenção", "Limpeza"],
      availability: "Quartas e Sábados",
      status: "Ativo"
    },
    { 
      id: 4, 
      name: "Ana Costa", 
      email: "ana@igreja.com",
      phone: "(11) 66666-6666",
      skills: ["Música", "Ensino"],
      availability: "Terças e Quintas",
      status: "Inativo"
    },
  ];

  const filteredVolunteers = volunteers.filter(volunteer => 
    volunteer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    volunteer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    volunteer.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Voluntários</Text>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
          <TextInput
            style={[styles.searchInput, { color: isDarkMode ? '#f9fafb' : '#111827' }]}
            placeholder="Buscar voluntários..."
            placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Button title="Adicionar" variant="primary" style={styles.addButton} />
      </View>
      
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>48</Text>
          <Text style={styles.statLabel}>Total</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>42</Text>
          <Text style={styles.statLabel}>Ativos</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>6</Text>
          <Text style={styles.statLabel}>Inativos</Text>
        </Card>
      </View>
      
      <View style={styles.volunteersList}>
        {filteredVolunteers.map((volunteer) => (
          <Card key={volunteer.id} style={styles.volunteerCard}>
            <View style={styles.volunteerHeader}>
              <View style={styles.volunteerInfo}>
                <Text style={styles.volunteerName}>{volunteer.name}</Text>
                <Text style={styles.volunteerEmail}>{volunteer.email}</Text>
                <Text style={styles.volunteerPhone}>{volunteer.phone}</Text>
              </View>
              <View style={[
                styles.statusBadge, 
                volunteer.status === 'Ativo' ? styles.activeStatus : styles.inactiveStatus
              ]}>
                <Text style={styles.statusText}>{volunteer.status}</Text>
              </View>
            </View>
            
            <View style={styles.skillsSection}>
              <Text style={styles.sectionLabel}>Habilidades:</Text>
              <View style={styles.skillsContainer}>
                {volunteer.skills.map((skill, index) => (
                  <View key={index} style={styles.skillBadge}>
                    <Text style={styles.skillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>
            
            <View style={styles.availabilitySection}>
              <Text style={styles.sectionLabel}>Disponibilidade:</Text>
              <Text style={styles.availabilityText}>{volunteer.availability}</Text>
            </View>
            
            <View style={styles.volunteerActions}>
              <Button title="Editar" variant="outline" style={styles.actionButton} />
              <Button title="Contatar" variant="primary" style={styles.actionButton} />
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
  volunteersList: {
    marginBottom: 16,
  },
  volunteerCard: {
    marginBottom: 16,
    padding: 16,
  },
  volunteerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  volunteerInfo: {
    flex: 1,
  },
  volunteerName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  volunteerEmail: {
    fontSize: 14,
    marginBottom: 2,
    opacity: 0.8,
  },
  volunteerPhone: {
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  activeStatus: {
    backgroundColor: '#dcfce7',
  },
  inactiveStatus: {
    backgroundColor: '#fee2e2',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  skillsSection: {
    marginBottom: 12,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  skillText: {
    fontSize: 12,
    color: '#1d4ed8',
    fontWeight: '600',
  },
  availabilitySection: {
    marginBottom: 16,
  },
  availabilityText: {
    fontSize: 14,
    opacity: 0.8,
  },
  volunteerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 8,
    paddingHorizontal: 16,
  },
});