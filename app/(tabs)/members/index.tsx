import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, TextInput } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function MembersScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const members = [
    { 
      id: 1, 
      name: "João Silva", 
      email: "joao@igreja.com", 
      status: "Ativo",
      role: "Membro",
      avatar: ""
    },
    { 
      id: 2, 
      name: "Maria Souza", 
      email: "maria@igreja.com", 
      status: "Ativo",
      role: "Líder de Grupo",
      avatar: ""
    },
    { 
      id: 3, 
      name: "Carlos Oliveira", 
      email: "carlos@igreja.com", 
      status: "Inativo",
      role: "Membro",
      avatar: ""
    },
    { 
      id: 4, 
      name: "Ana Costa", 
      email: "ana@igreja.com", 
      status: "Ativo",
      role: "Ministério de Música",
      avatar: ""
    },
  ];

  const filteredMembers = members.filter(member => 
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Membros</Text>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
          <TextInput
            style={[styles.searchInput, { color: isDarkMode ? '#f9fafb' : '#111827' }]}
            placeholder="Buscar membros..."
            placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Button title="Adicionar" variant="primary" style={styles.addButton} />
      </View>
      
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>1,240</Text>
          <Text style={styles.statLabel}>Total</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>1,180</Text>
          <Text style={styles.statLabel}>Ativos</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>60</Text>
          <Text style={styles.statLabel}>Inativos</Text>
        </Card>
      </View>
      
      <View style={styles.membersList}>
        {filteredMembers.map((member) => (
          <Card key={member.id} style={styles.memberCard}>
            <View style={styles.memberHeader}>
              <View style={styles.memberAvatar} />
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <Text style={styles.memberEmail}>{member.email}</Text>
              </View>
              <View style={[
                styles.statusBadge, 
                member.status === 'Ativo' ? styles.activeStatus : styles.inactiveStatus
              ]}>
                <Text style={styles.statusText}>{member.status}</Text>
              </View>
            </View>
            <Text style={styles.memberRole}>{member.role}</Text>
            <View style={styles.memberActions}>
              <Button title="Ver Perfil" variant="outline" style={styles.actionButton} />
              <Button title="Enviar Mensagem" variant="primary" style={styles.actionButton} />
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
  membersList: {
    marginBottom: 16,
  },
  memberCard: {
    marginBottom: 12,
    padding: 16,
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  memberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e5e7eb',
    marginRight: 12,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  memberEmail: {
    fontSize: 14,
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
  memberRole: {
    fontSize: 14,
    marginBottom: 12,
    opacity: 0.8,
  },
  memberActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 8,
    paddingHorizontal: 16,
  },
});