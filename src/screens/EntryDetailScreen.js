import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card, Chip, Button, Divider } from 'react-native-paper';
import { format } from 'date-fns';
import { EMOTION_COLORS } from '../utils/moodAnalytics';
import { getSuggestionForEmotion } from '../data/suggestions';

export default function EntryDetailScreen({ navigation, route }) {
  const { entry } = route.params || {};
  const [suggestion, setSuggestion] = useState(null);

  if (!entry) {
    return (
      <View style={styles.container}>
        <Text>Entry not found</Text>
      </View>
    );
  }

  const handleGetSuggestion = () => {
    const emotionSuggestion = getSuggestionForEmotion(entry.primaryEmotion?.name);
    setSuggestion(emotionSuggestion);
  };

  const renderEmotionBar = (emotion, score) => {
    const width = `${score}%`;
    return (
      <View key={emotion} style={styles.emotionRow}>
        <Text style={styles.emotionLabel}>{emotion}</Text>
        <View style={styles.emotionBarContainer}>
          <View
            style={[
              styles.emotionBar,
              { 
                width, 
                backgroundColor: EMOTION_COLORS[emotion] || '#ccc' 
              },
            ]}
          />
        </View>
        <Text style={styles.emotionScore}>{score}%</Text>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Header Info */}
        <View style={styles.header}>
          <Text style={styles.date}>
            {format(new Date(entry.timestamp), 'EEEE, MMMM dd, yyyy')}
          </Text>
          <Text style={styles.time}>
            {format(new Date(entry.timestamp), 'h:mm a')}
          </Text>
        </View>

        {/* Primary Emotion */}
        <Card style={styles.emotionCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Primary Emotion</Text>
            <Chip
              textStyle={{ color: '#fff', fontSize: 16 }}
              style={[
                styles.primaryEmotionChip,
                { backgroundColor: EMOTION_COLORS[entry.primaryEmotion?.name] || '#ccc' },
              ]}
            >
              {entry.primaryEmotion?.name} ({entry.primaryEmotion?.confidence}%)
            </Chip>
          </Card.Content>
        </Card>

        {/* Entry Content */}
        <Card style={styles.entryCard}>
          <Card.Content>
            <Text style={styles.entryContent}>{entry.content}</Text>
          </Card.Content>
        </Card>

        {/* Mood Tag */}
        {entry.moodTag && (
          <View style={styles.moodTagContainer}>
            <Text style={styles.moodTagLabel}>Selected Mood:</Text>
            <Chip mode="outlined">{entry.moodTag}</Chip>
          </View>
        )}

        {/* Emotion Breakdown */}
        <Card style={styles.breakdownCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Emotion Analysis</Text>
            <Divider style={styles.divider} />
            {entry.emotions &&
              Object.entries(entry.emotions).map(([emotion, score]) =>
                renderEmotionBar(emotion, score)
              )}
          </Card.Content>
        </Card>

        {/* Wellness Suggestion */}
        <Card style={styles.suggestionCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Wellness Suggestion</Text>
            {!suggestion ? (
              <Button 
                mode="contained" 
                onPress={handleGetSuggestion}
                style={styles.suggestionButton}
              >
                Get Personalized Suggestion
              </Button>
            ) : (
              <View style={styles.suggestionContent}>
                <Text style={styles.suggestionTitle}>{suggestion.title}</Text>
                <Text style={styles.suggestionType}>
                  {suggestion.type} • {suggestion.duration}
                </Text>
                <Text style={styles.suggestionDescription}>
                  {suggestion.description}
                </Text>
              </View>
            )}
          </Card.Content>
        </Card>

        <View style={styles.bottomPadding} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  date: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  time: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  emotionCard: {
    marginBottom: 16,
  },
  primaryEmotionChip: {
    marginTop: 8,
    height: 32,
    alignSelf: 'flex-start',
  },
  entryCard: {
    marginBottom: 16,
  },
  entryContent: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  moodTagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  moodTagLabel: {
    marginRight: 8,
    color: '#666',
  },
  breakdownCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  divider: {
    marginBottom: 12,
  },
  emotionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  emotionLabel: {
    width: 80,
    fontSize: 14,
    color: '#666',
  },
  emotionBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#eee',
    borderRadius: 4,
    marginHorizontal: 8,
    overflow: 'hidden',
  },
  emotionBar: {
    height: '100%',
    borderRadius: 4,
  },
  emotionScore: {
    width: 40,
    textAlign: 'right',
    fontSize: 14,
    color: '#666',
  },
  suggestionCard: {
    marginBottom: 16,
    backgroundColor: '#F0F0FF',
  },
  suggestionButton: {
    backgroundColor: '#6C63FF',
  },
  suggestionContent: {
    marginTop: 8,
  },
  suggestionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  suggestionType: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  suggestionDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555',
  },
  bottomPadding: {
    height: 32,
  },
});
