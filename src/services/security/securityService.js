import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';

const BIOMETRIC_KEY = 'diario_ia_biometric_auth';

class SecurityService {
  constructor() {
    this.hasBiometric = null;
    this.biometricType = null;
  }

  async checkBiometricAvailability() {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      
      this.hasBiometric = hasHardware && isEnrolled;
      
      if (hasHardware) {
        const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
        if (supportedTypes.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
          this.biometricType = 'Face ID';
        } else if (supportedTypes.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
          this.biometricType = 'Fingerprint';
        } else {
          this.biometricType = 'Biometric';
        }
      }
      
      return this.hasBiometric;
    } catch (error) {
      console.error('Error checking biometric availability:', error);
      return false;
    }
  }

  async authenticate(promptMessage = 'Authenticate to access Diario IA') {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage,
        fallbackLabel: 'Use Passcode',
        disableDeviceFallback: false,
      });
      
      return result.success;
    } catch (error) {
      console.error('Authentication error:', error);
      return false;
    }
  }

  async enableBiometricAuth() {
    try {
      const authenticated = await this.authenticate('Enable biometric authentication');
      if (authenticated) {
        await SecureStore.setItemAsync(BIOMETRIC_KEY, 'enabled');
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error enabling biometric auth:', error);
      return false;
    }
  }

  async disableBiometricAuth() {
    try {
      await SecureStore.deleteItemAsync(BIOMETRIC_KEY);
      return true;
    } catch (error) {
      console.error('Error disabling biometric auth:', error);
      return false;
    }
  }

  async isBiometricEnabled() {
    try {
      const value = await SecureStore.getItemAsync(BIOMETRIC_KEY);
      return value === 'enabled';
    } catch (error) {
      console.error('Error checking biometric status:', error);
      return false;
    }
  }

  generateEncryptionKey() {
    // Generate a random 256-bit key
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  async initializeSecurity() {
    await this.checkBiometricAvailability();
    
    let encryptionKey = await SecureStore.getItemAsync('encryption_key');
    
    if (!encryptionKey) {
      encryptionKey = this.generateEncryptionKey();
      await SecureStore.setItemAsync('encryption_key', encryptionKey);
    }
    
    return encryptionKey;
  }
}

export default new SecurityService();
