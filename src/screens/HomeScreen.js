import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { FAB, Card, Chip, ActivityIndicator } from 'react-native-paper';
import { format } from 'date-fns';
import { setEntries, setLoading } from '../store/slices/entriesSlice';
import storageService from '../services/storage/storageService';
import sentimentAnalysis from '../services/ai/sentimentAnalysis';
import { EMOTION_COLORS } from '../utils/moodAnalytics';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const entries = useSelector((state) => state.entries.entries);
  const loading = useSelector((state) => state.entries.loading);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = async () => {
    try {
      dispatch(setLoading(true));
      const loadedEntries = await storageService.getAllEntries();
      dispatch(setEntries(loadedEntries));
    } catch (error) {
      console.error('Error loading entries:', error);
    } finally {
      dispatch(setLoading(false));
      setRefreshing(false);
    }
  };

  const handleNewEntry = () => {
    navigation.navigate('EntryEditor', {
      onSave: async (entryData) => {
        // Analyze sentiment
        try {
          const analysis = await sentimentAnalysis.analyze(entryData.content);
          const entry = {
            ...entryData,
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            emotions: analysis.emotions,
            primaryEmotion: analysis.primaryEmotion,
          };
          
          await storageService.saveEntry(entry);
          await loadEntries();
          return true;
        } catch (error) {
          console.error('Error saving entry:', error);
          return false;
        }
      },
    });
  };

  const renderEntry = ({ item }) => (
    <Card 
      style={styles.entryCard} 
      onPress={() => navigation.navigate('EntryDetail', { entry: item })}
    >
      <Card.Content>
        <View style={styles.entryHeader}>
          <Text style={styles.entryDate}>
            {format(new Date(item.timestamp), 'MMMM dd, yyyy')}
          </Text>
          <Chip
            textStyle={{ color: '#fff' }}
            style={[
              styles.emotionChip,
              { backgroundColor: EMOTION_COLORS[item.primaryEmotion?.name] || '#ccc' },
            ]}
            compact
          >
            {item.primaryEmotion?.name || 'Unknown'}
          </Chip>
        </View>
        <Text style={styles.entryPreview} numberOfLines={2}>
          {item.content}
        </Text>
        {item.moodTag && (
          <Text style={styles.moodTag}>Mood: {item.moodTag}</Text>
        )}
      </Card.Content>
    </Card>
  );

  if (loading && entries.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={styles.loadingText}>Loading your diary...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {entries.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No entries yet</Text>
          <Text style={styles.emptySubtitle}>
            Start writing to track your emotional journey
          </Text>
        </View>
      ) : (
        <FlatList
          data={entries}
          renderItem={renderEntry}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          onRefresh={loadEntries}
          refreshing={refreshing}
        />
      )}
      
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={handleNewEntry}
        color="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 16,
  },
  entryCard: {
    marginBottom: 12,
    elevation: 2,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  entryDate: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  emotionChip: {
    height: 24,
  },
  entryPreview: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  moodTag: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6C63FF',
  },
});
