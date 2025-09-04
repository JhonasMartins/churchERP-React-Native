import React, { useState } from 'react';
import { StyleSheet, ScrollView, View, TextInput } from 'react-native';
import { Text } from '@/components/Themed';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useThemeColor } from '@/hooks/useThemeColor';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function MediaScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const isDarkMode = useThemeColor('', '') === '#1f2937';
  
  const mediaItems = [
    { 
      id: 1, 
      title: "Culto de Domingo - 05/09/2025", 
      type: "video",
      date: "05 Set, 2025",
      duration: "1h 25m",
      views: 1240
    },
    { 
      id: 2, 
      title: "Ensino Dominical - Vivendo na Fé", 
      type: "audio",
      date: "04 Set, 2025",
      duration: "45m 12s",
      views: 856
    },
    { 
      id: 3, 
      title: "Momento de Adoração - Setembro", 
      type: "audio",
      date: "03 Set, 2025",
      duration: "32m 45s",
      views: 632
    },
    { 
      id: 4, 
      title: "Batismo de Setembro", 
      type: "video",
      date: "02 Set, 2025",
      duration: "1h 12m",
      views: 980
    },
  ];

  const filteredMedia = mediaItems.filter(media => 
    media.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mídia</Text>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
          <TextInput
            style={[styles.searchInput, { color: isDarkMode ? '#f9fafb' : '#111827' }]}
            placeholder="Buscar mídias..."
            placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Button title="Upload" variant="primary" style={styles.addButton} />
      </View>
      
      <View style={styles.statsContainer}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>48</Text>
          <Text style={styles.statLabel}>Vídeos</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>32</Text>
          <Text style={styles.statLabel}>Áudios</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>1.240</Text>
          <Text style={styles.statLabel}>Visualizações</Text>
        </Card>
      </View>
      
      <View style={styles.mediaList}>
        {filteredMedia.map((media) => (
          <Card key={media.id} style={styles.mediaCard}>
            <View style={styles.mediaThumbnail}>
              <FontAwesome 
                name={media.type === 'video' ? 'film' : 'music'} 
                size={48} 
                color="#3b82f6" 
              />
            </View>
            
            <View style={styles.mediaInfo}>
              <Text style={styles.mediaTitle}>{media.title}</Text>
              <View style={styles.mediaDetails}>
                <Text style={styles.mediaDate}>{media.date}</Text>
                <Text style={styles.mediaDuration}>{media.duration}</Text>
              </View>
              <View style={styles.mediaStats}>
                <View style={styles.statItem}>
                  <FontAwesome name="eye" size={14} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                  <Text style={styles.statText}>{media.views}</Text>
                </View>
                <View style={styles.statItem}>
                  <FontAwesome name="download" size={14} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                  <Text style={styles.statText}>142</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.mediaActions}>
              <Button title="Ver" variant="primary" style={styles.actionButton} />
              <Button title="Compartilhar" variant="outline" style={styles.actionButton} />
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
  mediaList: {
    marginBottom: 16,
  },
  mediaCard: {
    marginBottom: 16,
    padding: 16,
  },
  mediaThumbnail: {
    height: 120,
    backgroundColor: '#dbeafe',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  mediaInfo: {
    marginBottom: 16,
  },
  mediaTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  mediaDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  mediaDate: {
    fontSize: 14,
    opacity: 0.8,
  },
  mediaDuration: {
    fontSize: 14,
    opacity: 0.8,
  },
  mediaStats: {
    flexDirection: 'row',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    marginLeft: 4,
    fontSize: 14,
  },
  mediaActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 8,
    paddingHorizontal: 16,
  },
});