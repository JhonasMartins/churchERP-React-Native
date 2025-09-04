import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, TextInput } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function DonationsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const donations = [
    { 
      id: 1, 
      donor: "João Silva", 
      amount: 150,
      date: "05 Set, 2025",
      type: "Dízimo",
      status: "Confirmado"
    },
    { 
      id: 2, 
      donor: "Maria Souza", 
      amount: 80,
      date: "05 Set, 2025",
      type: "Oferta",
      status: "Confirmado"
    },
    { 
      id: 3, 
      donor: "Carlos Oliveira", 
      amount: 200,
      date: "04 Set, 2025",
      type: "Dízimo",
      status: "Pendente"
    },
    { 
      id: 4, 
      donor: "Ana Costa", 
      amount: 50,
      date: "04 Set, 2025",
      type: "Oferta",
      status: "Confirmado"
    },
  ];

  const filteredDonations = donations.filter(donation => 
    donation.donor.toLowerCase().includes(searchQuery.toLowerCase()) ||
    donation.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Doações</Text>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
          <TextInput
            style={[styles.searchInput, { color: isDarkMode ? '#f9fafb' : '#111827' }]}
            placeholder="Buscar doações..."
            placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Button title="Registrar" variant="primary" style={styles.addButton} />
      </View>
      
      <View style={styles.summaryContainer}>
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Recebido</Text>
          <Text style={[styles.summaryValue, styles.incomeValue]}>R$ 480</Text>
        </Card>
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Pendentes</Text>
          <Text style={[styles.summaryValue, styles.pendingValue]}>R$ 200</Text>
        </Card>
      </View>
      
      <View style={styles.donationsList}>
        {filteredDonations.map((donation) => (
          <Card key={donation.id} style={styles.donationCard}>
            <View style={styles.donationHeader}>
              <View>
                <Text style={styles.donorName}>{donation.donor}</Text>
                <Text style={styles.donationType}>{donation.type}</Text>
              </View>
              <Text style={[
                styles.donationAmount,
                donation.status === 'Confirmado' ? styles.confirmedAmount : styles.pendingAmount
              ]}>
                R$ {donation.amount}
              </Text>
            </View>
            <View style={styles.donationFooter}>
              <Text style={styles.donationDate}>{donation.date}</Text>
              <View style={[
                styles.statusBadge, 
                donation.status === 'Confirmado' ? styles.confirmedStatus : styles.pendingStatus
              ]}>
                <Text style={styles.statusText}>{donation.status}</Text>
              </View>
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
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    marginHorizontal: 4,
    padding: 16,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.8,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  incomeValue: {
    color: '#10B981',
  },
  pendingValue: {
    color: '#F59E0B',
  },
  donationsList: {
    marginBottom: 16,
  },
  donationCard: {
    marginBottom: 12,
    padding: 16,
  },
  donationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  donorName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  donationType: {
    fontSize: 14,
    opacity: 0.8,
  },
  donationAmount: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  confirmedAmount: {
    color: '#10B981',
  },
  pendingAmount: {
    color: '#F59E0B',
  },
  donationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  donationDate: {
    fontSize: 12,
    opacity: 0.6,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  confirmedStatus: {
    backgroundColor: '#dcfce7',
  },
  pendingStatus: {
    backgroundColor: '#ffedd5',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
});