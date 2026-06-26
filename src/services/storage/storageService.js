import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { AES, enc } from 'crypto-js';

const ENCRYPTION_KEY_STORAGE = 'diario_ia_encryption_key';
const ENTRIES_STORAGE = 'diario_ia_entries';
const USER_DATA_STORAGE = 'diario_ia_user_data';

class StorageService {
  constructor() {
    this.encryptionKey = null;
  }

  async setEncryptionKey(key) {
    this.encryptionKey = key;
    await SecureStore.setItemAsync(ENCRYPTION_KEY_STORAGE, key);
  }

  async getEncryptionKey() {
    if (this.encryptionKey) {
      return this.encryptionKey;
    }
    
    const key = await SecureStore.getItemAsync(ENCRYPTION_KEY_STORAGE);
    this.encryptionKey = key;
    return key;
  }

  async encryptData(data) {
    const key = await this.getEncryptionKey();
    if (!key) {
      throw new Error('No encryption key available');
    }
    return AES.encrypt(JSON.stringify(data), key).toString();
  }

  async decryptData(encryptedData) {
    const key = await this.getEncryptionKey();
    if (!key) {
      throw new Error('No encryption key available');
    }
    const bytes = AES.decrypt(encryptedData, key);
    return JSON.parse(bytes.toString(enc.Utf8));
  }

  // Diary Entries
  async saveEntry(entry) {
    try {
      const encryptedEntry = await this.encryptData(entry);
      const existingEntries = await this.getAllEntries();
      existingEntries.unshift(encryptedEntry);
      await AsyncStorage.setItem(
        ENTRIES_STORAGE,
        JSON.stringify(existingEntries)
      );
      return entry;
    } catch (error) {
      console.error('Error saving entry:', error);
      throw error;
    }
  }

  async getAllEntries() {
    try {
      const entriesJson = await AsyncStorage.getItem(ENTRIES_STORAGE);
      if (!entriesJson) {
        return [];
      }

      const encryptedEntries = JSON.parse(entriesJson);
      const decryptedEntries = [];

      for (const encryptedEntry of encryptedEntries) {
        try {
          const decrypted = await this.decryptData(encryptedEntry);
          decryptedEntries.push(decrypted);
        } catch (error) {
          console.warn('Failed to decrypt entry, skipping:', error);
        }
      }

      return decryptedEntries.sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
      );
    } catch (error) {
      console.error('Error getting entries:', error);
      return [];
    }
  }

  async updateEntry(updatedEntry) {
    try {
      const entries = await this.getAllEntries();
      const index = entries.findIndex((e) => e.id === updatedEntry.id);
      
      if (index === -1) {
        throw new Error('Entry not found');
      }

      entries[index] = updatedEntry;
      
      // Re-encrypt all entries
      const encryptedEntries = [];
      for (const entry of entries) {
        const encrypted = await this.encryptData(entry);
        encryptedEntries.push(encrypted);
      }

      await AsyncStorage.setItem(
        ENTRIES_STORAGE,
        JSON.stringify(encryptedEntries)
      );

      return updatedEntry;
    } catch (error) {
      console.error('Error updating entry:', error);
      throw error;
    }
  }

  async deleteEntry(entryId) {
    try {
      const entries = await this.getAllEntries();
      const filteredEntries = entries.filter((e) => e.id !== entryId);

      const encryptedEntries = [];
      for (const entry of filteredEntries) {
        const encrypted = await this.encryptData(entry);
        encryptedEntries.push(encrypted);
      }

      await AsyncStorage.setItem(
        ENTRIES_STORAGE,
        JSON.stringify(encryptedEntries)
      );

      return true;
    } catch (error) {
      console.error('Error deleting entry:', error);
      throw error;
    }
  }

  // User Preferences
  async saveUserPreferences(preferences) {
    try {
      const encrypted = await this.encryptData(preferences);
      await AsyncStorage.setItem(USER_DATA_STORAGE, encrypted);
      return preferences;
    } catch (error) {
      console.error('Error saving preferences:', error);
      throw error;
    }
  }

  async getUserPreferences() {
    try {
      const encrypted = await AsyncStorage.getItem(USER_DATA_STORAGE);
      if (!encrypted) {
        return null;
      }
      return await this.decryptData(encrypted);
    } catch (error) {
      console.error('Error getting preferences:', error);
      return null;
    }
  }

  // Clear all data (for privacy)
  async clearAllData() {
    try {
      await AsyncStorage.multiRemove([
        ENTRIES_STORAGE,
        USER_DATA_STORAGE,
      ]);
      await SecureStore.deleteItemAsync(ENCRYPTION_KEY_STORAGE);
      this.encryptionKey = null;
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      throw error;
    }
  }

  // Export data (for backup)
  async exportData() {
    try {
      const entries = await this.getAllEntries();
      const preferences = await this.getUserPreferences();
      
      return {
        entries,
        preferences,
        exportedAt: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error exporting data:', error);
      throw error;
    }
  }
}

export default new StorageService();
