import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

export default function UsersScreen() {
  const users = [
    { id: 1, name: 'João Silva', role: 'Administrador', email: 'joao@igreja.com', status: 'Ativo' },
    { id: 2, name: 'Maria Souza', role: 'Financeiro', email: 'maria@igreja.com', status: 'Ativo' },
    { id: 3, name: 'Carlos Oliveira', role: 'Eventos', email: 'carlos@igreja.com', status: 'Inativo' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Usuários</Text>
      <Text style={styles.subtitle}>Gerenciar usuários do sistema</Text>
      
      <Button title="Adicionar Usuário" variant="primary" style={styles.addButton} />
      
      {users.map((user) => (
        <Card key={user.id} style={styles.userCard}>
          <View style={styles.userHeader}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={[styles.userStatus, user.status === 'Ativo' ? styles.activeStatus : styles.inactiveStatus]}>
              {user.status}
            </Text>
          </View>
          <Text style={styles.userRole}>{user.role}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          <View style={styles.userActions}>
            <Button title="Editar" variant="outline" style={styles.actionButton} />
            <Button title="Excluir" variant="outline" style={[styles.actionButton, styles.deleteButton]} />
          </View>
        </Card>
      ))}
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
  addButton: {
    marginBottom: 16,
  },
  userCard: {
    marginBottom: 16,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  userStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeStatus: {
    backgroundColor: '#10B981',
    color: '#fff',
  },
  inactiveStatus: {
    backgroundColor: '#EF4444',
    color: '#fff',
  },
  userRole: {
    fontSize: 16,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    marginBottom: 12,
    opacity: 0.8,
  },
  userActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 8,
  },
  deleteButton: {
    borderColor: '#EF4444',
  },
});