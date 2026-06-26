import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Card, Button, Switch, List, Divider } from 'react-native-paper';
import securityService from '../services/security/securityService';
import storageService from '../services/storage/storageService';
import { setBiometricEnabled, logout } from '../store/slices/userSlice';

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const biometricEnabled = useSelector((state) => state.user.biometricEnabled);
  const [hasBiometric, setHasBiometric] = useState(false);
  const [biometricType, setBiometricType] = useState('Biometric');
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    checkBiometric();
  }, []);

  const checkBiometric = async () => {
    const available = await securityService.checkBiometricAvailability();
    setHasBiometric(available);
    setBiometricType(securityService.biometricType || 'Biometric');
    
    const enabled = await securityService.isBiometricEnabled();
    dispatch(setBiometricEnabled(enabled));
  };

  const handleToggleBiometric = async () => {
    if (biometricEnabled) {
      const success = await securityService.disableBiometricAuth();
      if (success) {
        dispatch(setBiometricEnabled(false));
        Alert.alert('Success', 'Biometric authentication disabled');
      }
    } else {
      const success = await securityService.enableBiometricAuth();
      if (success) {
        dispatch(setBiometricEnabled(true));
        Alert.alert('Success', 'Biometric authentication enabled');
      }
    }
  };

  const handleDeleteAllData = () => {
    Alert.alert(
      'Delete All Data',
      'This will permanently delete all your diary entries and settings. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Everything',
          style: 'destructive',
          onPress: async () => {
            try {
              await storageService.clearAllData();
              dispatch(logout());
              Alert.alert('Success', 'All data has been deleted');
            } catch (error) {
              Alert.alert('Error', 'Failed to delete data');
            }
          },
        },
      ]
    );
  };

  const handleExportData = async () => {
    try {
      const data = await storageService.exportData();
      Alert.alert(
        'Export Data',
        `Exported ${data.entries.length} entries. In a real app, this would generate a PDF report.`,
        [{ text: 'OK' }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to export data');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Profile Header */}
        <Card style={styles.headerCard}>
          <Card.Content style={styles.headerContent}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <Text style={styles.userName}>Ana</Text>
            <Text style={styles.userSubtitle}>Mental Wellness Journey</Text>
          </Card.Content>
        </Card>

        {/* Security Settings */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Security & Privacy</Text>
            <Divider style={styles.divider} />
            
            <List.Item
              title={`${biometricType} Authentication`}
              description="Unlock with your biometrics"
              left={(props) => <List.Icon {...props} icon="fingerprint" />}
              right={() => (
                <Switch
                  value={biometricEnabled}
                  onValueChange={handleToggleBiometric}
                  disabled={!hasBiometric}
                  color="#6C63FF"
                />
              )}
            />
            
            {!hasBiometric && (
              <Text style={styles.helperText}>
                Biometric authentication not available on this device
              </Text>
            )}
          </Card.Content>
        </Card>

        {/* Preferences */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Preferences</Text>
            <Divider style={styles.divider} />
            
            <List.Item
              title="Daily Reminders"
              description="Get reminded to write daily"
              left={(props) => <List.Icon {...props} icon="bell" />}
              right={() => (
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  color="#6C63FF"
                />
              )}
            />
          </Card.Content>
        </Card>

        {/* Data Management */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Data Management</Text>
            <Divider style={styles.divider} />
            
            <Button
              mode="outlined"
              onPress={handleExportData}
              style={styles.button}
              contentStyle={styles.buttonContent}
              icon="download"
            >
              Export My Data
            </Button>
            
            <Button
              mode="outlined"
              onPress={handleDeleteAllData}
              style={[styles.button, styles.dangerButton]}
              contentStyle={styles.buttonContent}
              icon="delete"
              textColor="#E74C3C"
            >
              Delete All Data
            </Button>
          </Card.Content>
        </Card>

        {/* App Info */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.sectionTitle}>About Diario IA</Text>
            <Divider style={styles.divider} />
            
            <Text style={styles.infoText}>Version 1.0.0</Text>
            <Text style={styles.infoText}>
              Your mental health companion powered by AI
            </Text>
            <Text style={styles.disclaimer}>
              This app is not a substitute for professional mental health care. 
              If you're in crisis, please contact emergency services or a 
              mental health professional.
            </Text>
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
  headerCard: {
    marginBottom: 16,
  },
  headerContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  userSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  card: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  divider: {
    marginBottom: 8,
  },
  helperText: {
    fontSize: 12,
    color: '#999',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  button: {
    marginVertical: 8,
    borderColor: '#6C63FF',
  },
  dangerButton: {
    borderColor: '#E74C3C',
  },
  buttonContent: {
    paddingVertical: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  disclaimer: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
    marginTop: 16,
    lineHeight: 18,
  },
  bottomPadding: {
    height: 32,
  },
});
