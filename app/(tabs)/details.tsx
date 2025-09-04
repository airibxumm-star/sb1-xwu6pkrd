import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Info, Globe, Clock, Shield } from 'lucide-react-native';

interface DetailedLocationData {
  ip: string;
  city: string;
  region: string;
  country: string;
  postal: string;
  latitude: number;
  longitude: number;
  org: string;
  timezone: string;
  utc_offset: string;
  country_code: string;
  region_code: string;
  currency: string;
  languages: string;
}

export default function DetailsTab() {
  const [detailsData, setDetailsData] = useState<DetailedLocationData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchDetailedData = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/');
      const data = await response.json();
      
      setDetailsData({
        ip: data.ip,
        city: data.city || 'Unknown',
        region: data.region || 'Unknown',
        country: data.country_name || 'Unknown',
        postal: data.postal || 'Unknown',
        latitude: data.latitude || 0,
        longitude: data.longitude || 0,
        org: data.org || 'Unknown',
        timezone: data.timezone || 'Unknown',
        utc_offset: data.utc_offset || 'Unknown',
        country_code: data.country_code || 'Unknown',
        region_code: data.region_code || 'Unknown',
        currency: data.currency || 'Unknown',
        languages: data.languages || 'Unknown',
      });
    } catch (error) {
      console.error('Failed to fetch detailed data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetailedData();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#3B82F6" />
          <Text style={styles.loadingText}>Loading detailed information...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Info size={32} color="#3B82F6" />
          <Text style={styles.title}>Detailed Information</Text>
        </View>

        {detailsData && (
          <>
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Globe size={24} color="#14B8A6" />
                <Text style={styles.cardTitle}>Geographic Details</Text>
              </View>
              <View style={styles.detailsInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Latitude:</Text>
                  <Text style={styles.value}>{detailsData.latitude.toFixed(6)}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Longitude:</Text>
                  <Text style={styles.value}>{detailsData.longitude.toFixed(6)}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Country Code:</Text>
                  <Text style={styles.value}>{detailsData.country_code}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Region Code:</Text>
                  <Text style={styles.value}>{detailsData.region_code}</Text>
                </View>
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Clock size={24} color="#14B8A6" />
                <Text style={styles.cardTitle}>Time & Currency</Text>
              </View>
              <View style={styles.detailsInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Timezone:</Text>
                  <Text style={styles.value}>{detailsData.timezone}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>UTC Offset:</Text>
                  <Text style={styles.value}>{detailsData.utc_offset}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Currency:</Text>
                  <Text style={styles.value}>{detailsData.currency}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Languages:</Text>
                  <Text style={styles.value}>{detailsData.languages}</Text>
                </View>
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Shield size={24} color="#14B8A6" />
                <Text style={styles.cardTitle}>Network Information</Text>
              </View>
              <View style={styles.detailsInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>IP Address:</Text>
                  <Text style={styles.value}>{detailsData.ip}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>ISP/Organization:</Text>
                  <Text style={[styles.value, styles.wrapText]}>{detailsData.org}</Text>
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
  detailsInfo: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6B7280',
    flex: 1,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  wrapText: {
    textAlign: 'left',
  },
});