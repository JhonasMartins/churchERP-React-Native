import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Drawer } from 'expo-router/drawer';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';

export default function DrawerLayout() {
  const colorScheme = useColorScheme();
  
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors[colorScheme ?? 'light'].background,
        },
        headerTintColor: Colors[colorScheme ?? 'light'].text,
        drawerActiveBackgroundColor: Colors[colorScheme ?? 'light'].tint,
        drawerActiveTintColor: '#fff',
        drawerInactiveTintColor: Colors[colorScheme ?? 'light'].text,
      }}>
      <Drawer.Screen
        name="index"
        options={{
          title: 'Dashboard',
          drawerLabel: 'Dashboard',
          drawerIcon: ({ color, size }) => (
            <FontAwesome name="home" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="members"
        options={{
          title: 'Membros',
          drawerLabel: 'Membros',
          drawerIcon: ({ color, size }) => (
            <FontAwesome name="users" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="events"
        options={{
          title: 'Eventos',
          drawerLabel: 'Eventos',
          drawerIcon: ({ color, size }) => (
            <FontAwesome name="calendar" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="finance"
        options={{
          title: 'Finanças',
          drawerLabel: 'Finanças',
          drawerIcon: ({ color, size }) => (
            <FontAwesome name="money" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="groups"
        options={{
          title: 'Grupos',
          drawerLabel: 'Grupos',
          drawerIcon: ({ color, size }) => (
            <FontAwesome name="group" color={color} size={size} />
          ),
        }}
      />
      <Drawer.Screen
        name="ministries"
        options={{
          title: 'Ministérios',
          drawerLabel: 'Ministérios',
          drawerIcon: ({ color, size }) => (
            <FontAwesome name="book" color={color} size={size} />
          ),
        }}
      />
    </Drawer>
  );
}