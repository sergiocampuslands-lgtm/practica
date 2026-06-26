import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { Button, Chip, HelperText, ActivityIndicator } from 'react-native-paper';

const MOOD_OPTIONS = [
  'Happy',
  'Sad',
  'Anxious',
  'Angry',
  'Calm',
  'Excited',
  'Tired',
  'Stressed',
];

export default function EntryEditorScreen({ navigation, route }) {
  const { onSave } = route.params || {};
  const [content, setContent] = useState('');
  const [selectedMood, setSelectedMood] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    // Validate content length
    if (content.length < 50) {
      setError('Entry must be at least 50 characters');
      return;
    }

    if (content.length > 2000) {
      setError('Entry cannot exceed 2000 characters');
      return;
    }

    try {
      setIsSaving(true);
      setError('');

      const success = await onSave({
        content: content.trim(),
        moodTag: selectedMood,
      });

      if (success) {
        navigation.goBack();
      } else {
        Alert.alert('Error', 'Failed to save entry. Please try again.');
      }
    } catch (err) {
      console.error('Save error:', err);
      Alert.alert('Error', 'An unexpected error occurred.');
    } finally {
      setIsSaving(false);
    }
  };

  const toggleMood = (mood) => {
    setSelectedMood(selectedMood === mood ? null : mood);
  };

  const characterCount = content.length;

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.content}>
        <Text style={styles.label}>How are you feeling? (Optional)</Text>
        <View style={styles.moodChips}>
          {MOOD_OPTIONS.map((mood) => (
            <Chip
              key={mood}
              selected={selectedMood === mood}
              onPress={() => toggleMood(mood)}
              style={[
                styles.moodChip,
                selectedMood === mood && styles.moodChipSelected,
              ]}
              textStyle={[
                styles.moodChipText,
                selectedMood === mood && styles.moodChipTextSelected,
              ]}
              mode="outlined"
            >
              {mood}
            </Chip>
          ))}
        </View>

        <Text style={[styles.label, styles.textareaLabel]}>Write your thoughts...</Text>
        <TextInput
          style={[
            styles.textarea,
            error && styles.textareaError,
          ]}
          multiline
          maxLength={2000}
          placeholder="Dear diary..."
          placeholderTextColor="#999"
          value={content}
          onChangeText={(text) => {
            setContent(text);
            if (text.length >= 50) {
              setError('');
            }
          }}
        />

        <HelperText type="error" visible={!!error}>
          {error}
        </HelperText>

        <View style={styles.footer}>
          <Text style={styles.characterCount}>
            {characterCount}/2000 characters (min: 50)
          </Text>

          <Button
            mode="contained"
            onPress={handleSave}
            disabled={isSaving || characterCount < 50}
            loading={isSaving}
            style={styles.saveButton}
            contentStyle={styles.saveButtonContent}
          >
            {isSaving ? 'Saving...' : 'Save Entry'}
          </Button>
        </View>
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
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  textareaLabel: {
    marginTop: 24,
  },
  moodChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  moodChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  moodChipSelected: {
    backgroundColor: '#6C63FF',
    borderColor: '#6C63FF',
  },
  moodChipText: {
    color: '#6C63FF',
  },
  moodChipTextSelected: {
    color: '#fff',
  },
  textarea: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    lineHeight: 24,
    minHeight: 200,
    borderWidth: 1,
    borderColor: '#ddd',
    textAlignVertical: 'top',
  },
  textareaError: {
    borderColor: '#E74C3C',
  },
  footer: {
    marginTop: 16,
    marginBottom: 32,
  },
  characterCount: {
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
    marginBottom: 16,
  },
  saveButton: {
    backgroundColor: '#6C63FF',
    borderRadius: 8,
  },
  saveButtonContent: {
    paddingVertical: 8,
  },
});
