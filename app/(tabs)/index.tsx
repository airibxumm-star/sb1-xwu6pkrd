import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, RefreshCw, Wifi } from 'lucide-react-native';

interface LocationData {
  ip: string;
  city: string;
  region: string;
  country: string;
  postal: string;
  org: string;
  timezone: string;
}

export default function LocationTab() {
  const [locationData, setLocationData] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLocationData = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      
      setLocationData({
        ip: data.ip,
        city: data.city || 'Unknown',
        region: data.region || 'Unknown',
        country: data.country_name || 'Unknown',
        postal: data.postal || 'Unknown',
        org: data.org || 'Unknown',
        timezone: data.timezone || 'Unknown',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch location data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchLocationData();
  };

  useEffect(() => {
    fetchLocationData();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#3B82F6" />
          <Text style={styles.loadingText}>Getting your location...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <MapPin size={32} color="#3B82F6" />
          <Text style={styles.title}>Your Location</Text>
          <TouchableOpacity
            style={styles.refreshButton}
            onPress={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw 
              size={20} 
              color="#3B82F6" 
              style={refreshing ? styles.rotating : undefined}
            />
          </TouchableOpacity>
        </View>

        {locationData && (
          <>
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Wifi size={24} color="#14B8A6" />
                <Text style={styles.cardTitle}>IP Address</Text>
              </View>
              <Text style={styles.ipAddress}>{locationData.ip}</Text>
            </View>

            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <MapPin size={24} color="#14B8A6" />
                <Text style={styles.cardTitle}>Location Details</Text>
              </View>
              <View style={styles.locationInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>City:</Text>
                  <Text style={styles.value}>{locationData.city}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>State:</Text>
                  <Text style={styles.value}>{locationData.region}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>ZIP Code:</Text>
                  <Text style={styles.value}>{locationData.postal}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Country:</Text>
                  <Text style={styles.value}>{locationData.country}</Text>
                </View>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Additional Information</Text>
              <View style={styles.locationInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>ISP:</Text>
                  <Text style={styles.value}>{locationData.org}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Timezone:</Text>
                  <Text style={styles.value}>{locationData.timezone}</Text>
                </View>
              </View>
            </View>
          </>
        )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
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
    flex: 1,
  },
  refreshButton: {
    padding: 8,
  },
  rotating: {
    transform: [{ rotate: '180deg' }],
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
  },
  ipAddress: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3B82F6',
    textAlign: 'center',
    padding: 16,
    backgroundColor: '#F0F9FF',
    borderRadius: 12,
  },
  locationInfo: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6B7280',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
});