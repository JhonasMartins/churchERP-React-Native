import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function MoreScreen() {
  const menuItems = [
    { 
      id: 1, 
      title: "Grupos", 
      icon: "group", 
      description: "Gerenciar grupos e células",
      screen: "groups"
    },
    { 
      id: 2, 
      title: "Ministérios", 
      icon: "book", 
      description: "Coordenar ministérios",
      screen: "ministries"
    },
    { 
      id: 3, 
      title: "Voluntários", 
      icon: "hand-paper-o", 
      description: "Gerenciar voluntários",
      screen: "volunteers"
    },
    { 
      id: 4, 
      title: "Doações", 
      icon: "gift", 
      description: "Acompanhar doações",
      screen: "donations"
    },
    { 
      id: 5, 
      title: "Pedidos de Oração", 
      icon: "pray", 
      description: "Ver pedidos de oração",
      screen: "prayer-requests"
    },
    { 
      id: 6, 
      title: "Mídia", 
      icon: "file-video-o", 
      description: "Biblioteca de mídias",
      screen: "media"
    },
    { 
      id: 7, 
      title: "Relatórios", 
      icon: "bar-chart", 
      description: "Ver relatórios e estatísticas",
      screen: "reports"
    },
    { 
      id: 8, 
      title: "Configurações", 
      icon: "cog", 
      description: "Configurações do sistema",
      screen: "settings"
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mais Opções</Text>
      <Text style={styles.subtitle}>Acesse todas as funcionalidades do sistema</Text>
      
      <View style={styles.menuGrid}>
        {menuItems.map((item) => (
          <Card key={item.id} style={styles.menuCard}>
            <View style={styles.iconContainer}>
              <FontAwesome name={item.icon as any} size={24} color="#3b82f6" />
            </View>
            <Text style={styles.menuTitle}>{item.title}</Text>
            <Text style={styles.menuDescription}>{item.description}</Text>
            <Button title="Acessar" variant="outline" style={styles.menuButton} />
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    opacity: 0.8,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuCard: {
    width: '48%',
    marginBottom: 16,
    padding: 16,
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  menuDescription: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
    opacity: 0.8,
  },
  menuButton: {
    paddingHorizontal: 16,
  },
});