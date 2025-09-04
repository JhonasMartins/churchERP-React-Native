import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

export default function MemberDetailScreen() {
  // Mock member data
  const member = {
    id: '1',
    name: 'João Silva',
    email: 'joao.silva@example.com',
    phone: '(11) 99999-9999',
    address: 'Rua das Flores, 123',
    status: 'Ativo',
    memberSince: '15/03/2020',
    lastVisit: '01/09/2025',
    groups: ['Grupo de Oração', 'Ministério de Música'],
    avatar: '',
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar} />
        </View>
        <View style={styles.memberInfo}>
          <Text style={styles.memberName}>{member.name}</Text>
          <Text style={styles.memberStatus}>{member.status}</Text>
        </View>
      </View>
      
      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Informações Pessoais</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{member.email}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Telefone:</Text>
          <Text style={styles.value}>{member.phone}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Endereço:</Text>
          <Text style={styles.value}>{member.address}</Text>
        </View>
      </Card>
      
      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Informações da Igreja</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Membro desde:</Text>
          <Text style={styles.value}>{member.memberSince}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Última visita:</Text>
          <Text style={styles.value}>{member.lastVisit}</Text>
        </View>
      </Card>
      
      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Grupos e Ministérios</Text>
        {member.groups.map((group, index) => (
          <View key={index} style={styles.groupItem}>
            <Text style={styles.groupName}>{group}</Text>
          </View>
        ))}
      </Card>
      
      <View style={styles.actions}>
        <Button title="Editar Membro" variant="primary" style={styles.actionButton} />
        <Button title="Enviar Mensagem" variant="outline" style={styles.actionButton} />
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
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#9ca3af',
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  memberStatus: {
    fontSize: 16,
    color: '#10B981',
    fontWeight: '600',
  },
  section: {
    marginBottom: 16,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  label: {
    fontWeight: '600',
    width: 140,
  },
  value: {
    flex: 1,
  },
  groupItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  groupName: {
    fontSize: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 8,
  },
});