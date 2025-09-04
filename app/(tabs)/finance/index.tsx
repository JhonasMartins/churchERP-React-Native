import React, { useState } from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function FinanceScreen() {
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const [timeRange, setTimeRange] = useState('month');
  
  const financialData = {
    income: 24500,
    expenses: 12000,
    balance: 12500,
  };
  
  const transactions = [
    { 
      id: 1, 
      title: "Dízimo - João Silva", 
      amount: 150, 
      date: "05 Set, 2025", 
      type: "income",
      category: "Dízimos"
    },
    { 
      id: 2, 
      title: "Oferta - Culto", 
      amount: 850, 
      date: "05 Set, 2025", 
      type: "income",
      category: "Ofertas"
    },
    { 
      id: 3, 
      title: "Conta de Luz", 
      amount: 450, 
      date: "04 Set, 2025", 
      type: "expense",
      category: "Utilidades"
    },
    { 
      id: 4, 
      title: "Material de Limpeza", 
      amount: 120, 
      date: "03 Set, 2025", 
      type: "expense",
      category: "Manutenção"
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Finanças</Text>
      
      <View style={styles.timeRangeContainer}>
        {['week', 'month', 'year'].map((range) => (
          <Button
            key={range}
            title={range === 'week' ? 'Semana' : range === 'month' ? 'Mês' : 'Ano'}
            variant={timeRange === range ? 'primary' : 'outline'}
            style={[
              styles.timeRangeButton,
              timeRange === range && styles.activeTimeRangeButton
            ]}
            onPress={() => setTimeRange(range)}
          />
        ))}
      </View>
      
      <View style={styles.summaryContainer}>
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Receitas</Text>
          <Text style={[styles.summaryValue, styles.incomeValue]}>R$ {financialData.income.toLocaleString('pt-BR')}</Text>
        </Card>
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Despesas</Text>
          <Text style={[styles.summaryValue, styles.expenseValue]}>R$ {financialData.expenses.toLocaleString('pt-BR')}</Text>
        </Card>
        <Card style={[styles.summaryCard, styles.balanceCard]}>
          <Text style={styles.summaryLabel}>Saldo</Text>
          <Text style={[styles.summaryValue, styles.balanceValue]}>R$ {financialData.balance.toLocaleString('pt-BR')}</Text>
        </Card>
      </View>
      
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Transações Recentes</Text>
          <Button title="Ver tudo" variant="outline" style={styles.seeAllButton} />
        </View>
        
        <View style={styles.transactionsList}>
          {transactions.map((transaction) => (
            <Card key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionHeader}>
                <View>
                  <Text style={styles.transactionTitle}>{transaction.title}</Text>
                  <Text style={styles.transactionCategory}>{transaction.category}</Text>
                </View>
                <Text style={[
                  styles.transactionAmount,
                  transaction.type === 'income' ? styles.incomeAmount : styles.expenseAmount
                ]}>
                  {transaction.type === 'expense' ? '- ' : ''}R$ {transaction.amount}
                </Text>
              </View>
              <Text style={styles.transactionDate}>{transaction.date}</Text>
            </Card>
          ))}
        </View>
      </View>
      
      <View style={styles.actions}>
        <Button title="Adicionar Receita" variant="primary" style={styles.actionButton} />
        <Button title="Adicionar Despesa" variant="outline" style={styles.actionButton} />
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
  timeRangeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timeRangeButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 8,
  },
  activeTimeRangeButton: {
    // Inherits primary button styles
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    marginHorizontal: 4,
    padding: 16,
    alignItems: 'center',
  },
  balanceCard: {
    backgroundColor: '#dbeafe',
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
  expenseValue: {
    color: '#EF4444',
  },
  balanceValue: {
    color: '#1d4ed8',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  seeAllButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  transactionsList: {
    marginBottom: 16,
  },
  transactionCard: {
    marginBottom: 12,
    padding: 16,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  transactionCategory: {
    fontSize: 14,
    opacity: 0.8,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  incomeAmount: {
    color: '#10B981',
  },
  expenseAmount: {
    color: '#EF4444',
  },
  transactionDate: {
    fontSize: 12,
    opacity: 0.6,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
});