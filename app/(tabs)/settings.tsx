import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Info, Shield, Smartphone, RefreshCw } from 'lucide-react-native';

export default function SettingsTab() {
  const showAbout = () => {
    Alert.alert(
      'About IP Locator',
      'This app shows your current IP address and location information based on your internet connection. The data is provided by ipapi.co service.',
      [{ text: 'OK' }]
    );
  };

  const showPrivacy = () => {
    Alert.alert(
      'Privacy Information',
      'This app only displays publicly available information about your IP address. No personal data is collected or stored. All location data is fetched from public IP geolocation services.',
      [{ text: 'OK' }]
    );
  };

  const showHelp = () => {
    Alert.alert(
      'How to Use',
      '• Location Tab: Shows your IP address, city, state, and ZIP code\n• Details Tab: Provides additional geographic and network information\n• Use the refresh button to update your location data\n• Information is automatically fetched when you open the app',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Settings size={32} color="#3B82F6" />
          <Text style={styles.title}>Settings</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Information</Text>
          
          <TouchableOpacity style={styles.settingItem} onPress={showAbout}>
            <View style={styles.settingIcon}>
              <Info size={24} color="#3B82F6" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>About This App</Text>
              <Text style={styles.settingDescription}>
                Learn more about IP Locator
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem} onPress={showHelp}>
            <View style={styles.settingIcon}>
              <Smartphone size={24} color="#14B8A6" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>How to Use</Text>
              <Text style={styles.settingDescription}>
                Get help using the app features
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem} onPress={showPrivacy}>
            <View style={styles.settingIcon}>
              <Shield size={24} color="#F59E0B" />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Privacy Information</Text>
              <Text style={styles.settingDescription}>
                Learn about data usage and privacy
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>IP Locator</Text>
            <Text style={styles.infoVersion}>Version 1.0.0</Text>
            <Text style={styles.infoDescription}>
              A simple app to display your current IP address and location information.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Source</Text>
          
          <View style={styles.dataCard}>
            <Text style={styles.dataTitle}>IP Geolocation API</Text>
            <Text style={styles.dataDescription}>
              Location data is provided by ipapi.co, a reliable IP geolocation service.
            </Text>
            <View style={styles.dataFeatures}>
              <Text style={styles.featureItem}>• Real-time IP detection</Text>
              <Text style={styles.featureItem}>• Accurate location data</Text>
              <Text style={styles.featureItem}>• ISP information</Text>
              <Text style={styles.featureItem}>• Timezone details</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginLeft: 12,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingIcon: {
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 4,
  },
  infoVersion: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  infoDescription: {
    fontSize: 16,
    color: '#1F2937',
    lineHeight: 24,
  },
  dataCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  dataTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#14B8A6',
    marginBottom: 8,
  },
  dataDescription: {
    fontSize: 16,
    color: '#1F2937',
    lineHeight: 24,
    marginBottom: 16,
  },
  dataFeatures: {
    gap: 6,
  },
  featureItem: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
});