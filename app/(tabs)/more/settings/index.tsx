import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, Switch } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useColorScheme } from '@/components/useColorScheme';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  
  const settingsSections = [
    {
      title: "Preferências",
      items: [
        { 
          id: 1, 
          title: "Modo Escuro", 
          description: "Ativar tema escuro",
          type: "toggle",
          value: isDarkMode,
          onValueChange: setIsDarkMode
        },
        { 
          id: 2, 
          title: "Idioma", 
          description: "Português (Brasil)",
          type: "selector",
          value: "pt-BR"
        },
      ]
    },
    {
      title: "Notificações",
      items: [
        { 
          id: 3, 
          title: "Notificações", 
          description: "Receber notificações do sistema",
          type: "toggle",
          value: notifications,
          onValueChange: setNotifications
        },
        { 
          id: 4, 
          title: "Email", 
          description: "Receber notificações por email",
          type: "toggle",
          value: emailNotifications,
          onValueChange: setEmailNotifications,
          disabled: !notifications
        },
        { 
          id: 5, 
          title: "Push", 
          description: "Receber notificações push",
          type: "toggle",
          value: pushNotifications,
          onValueChange: setPushNotifications,
          disabled: !notifications
        },
      ]
    },
    {
      title: "Conta",
      items: [
        { 
          id: 6, 
          title: "Perfil", 
          description: "Editar informações do perfil",
          type: "navigation"
        },
        { 
          id: 7, 
          title: "Segurança", 
          description: "Alterar senha e segurança",
          type: "navigation"
        },
      ]
    },
    {
      title: "Sobre",
      items: [
        { 
          id: 8, 
          title: "Versão", 
          description: "1.0.0",
          type: "info"
        },
        { 
          id: 9, 
          title: "Termos de Uso", 
          description: "Políticas e termos de uso",
          type: "navigation"
        },
        { 
          id: 10, 
          title: "Política de Privacidade", 
          description: "Políticas de privacidade",
          type: "navigation"
        },
      ]
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Configurações</Text>
      <Text style={styles.subtitle}>Personalize sua experiência</Text>
      
      {settingsSections.map((section, index) => (
        <View key={index} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          {section.items.map((item) => (
            <Card key={item.id} style={styles.settingCard}>
              <View style={styles.settingHeader}>
                <View>
                  <Text style={styles.settingTitle}>{item.title}</Text>
                  <Text style={styles.settingDescription}>{item.description}</Text>
                </View>
                
                {item.type === 'toggle' && (
                  <Switch
                    value={item.value}
                    onValueChange={item.onValueChange}
                    disabled={item.disabled}
                    trackColor={{ false: '#767577', true: '#3b82f6' }}
                    thumbColor={item.value ? '#f4f3f4' : '#f4f3f4'}
                  />
                )}
                
                {item.type === 'selector' && (
                  <FontAwesome name="chevron-right" size={18} color="#9ca3af" />
                )}
                
                {item.type === 'navigation' && (
                  <FontAwesome name="chevron-right" size={18} color="#9ca3af" />
                )}
              </View>
            </Card>
          ))}
        </View>
      ))}
      
      <View style={styles.actions}>
        <Button title="Salvar Alterações" variant="primary" style={styles.actionButton} />
        <Button title="Sair" variant="outline" style={styles.actionButton} />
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  settingCard: {
    marginBottom: 8,
    padding: 16,
  },
  settingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    opacity: 0.8,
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