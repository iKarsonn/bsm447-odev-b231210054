import { StatusBar } from 'expo-status-bar';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

export default function UniversityDetailScreen() {
  const university = {
    name: 'Baku State University',
    country: 'Azerbaijan',
    domain: 'bsu.edu.az',
    website: 'https://bsu.edu.az',
    location: 'Baku',
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar style="dark" />

        <View style={styles.header}>
          <Text style={styles.headerTitle}>Üniversite Detayı</Text>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.nameCard}>
            <Text style={styles.name}>{university.name}</Text>
            <Text style={styles.location}>{university.location}</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.label}>Ülke</Text>
            <Text style={styles.value}>{university.country}</Text>

            <Text style={styles.label}>Alan adı</Text>
            <Text style={styles.value}>{university.domain}</Text>

            <Text style={styles.label}>Web sitesi</Text>
            <Text style={styles.value}>{university.website}</Text>
          </View>

          <Pressable
            style={styles.websiteButton}
            onPress={() => Linking.openURL(university.website)}
          >
            <Text style={styles.buttonText}>Web sitesini aç</Text>
          </Pressable>

          <Pressable style={styles.preferenceButton}>
            <Text style={styles.buttonText}>Tercih listeme ekle</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    backgroundColor: '#FFFFFF',
    borderBottomColor: '#E2E8F0',
    borderBottomWidth: 1,
    padding: 18,
  },

  headerTitle: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '700',
  },

  content: {
    padding: 16,
  },

  nameCard: {
    backgroundColor: '#0C4A6E',
    borderRadius: 14,
    padding: 20,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '700',
  },

  location: {
    color: '#BAE6FD',
    fontSize: 15,
    marginTop: 8,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 16,
    padding: 18,
  },

  label: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 12,
  },

  value: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 3,
  },

  websiteButton: {
    alignItems: 'center',
    backgroundColor: '#0C4A6E',
    borderRadius: 12,
    marginTop: 18,
    paddingVertical: 14,
  },

  preferenceButton: {
    alignItems: 'center',
    backgroundColor: '#15803D',
    borderRadius: 12,
    marginTop: 12,
    paddingVertical: 14,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});