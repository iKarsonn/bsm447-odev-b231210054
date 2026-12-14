import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

//Universite verilerinin cekilecegi API adresi
const UNIVERSITIES_URL =
  'https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json';

export default function UniversityListScreen({ navigation }) {
  //Liste, yuklenme, yenileme, hata ve arama durumlari
  const [universities, setUniversities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [searchText, setSearchText] = useState('');

  //API uzerinden Azerbaycan universitelerini ceken fonksiyon
  const loadUniversities = useCallback(async (isPullToRefresh = false) => {
    if (isPullToRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError('');

    try {
      const response = await fetch(UNIVERSITIES_URL);
      if (!response.ok) throw new Error('Veri alınamadı.');
      const data = await response.json();

      const azerbaijanUniversities = data.filter(
        (university) => university.alpha_two_code === 'AZ'
      );
      setUniversities(azerbaijanUniversities);
    } catch (err) {
      setError('Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadUniversities();
  }, [loadUniversities]);

  //Arama metnine gore universiteleri filtreler
  const filteredUniversities = universities.filter((university) =>
    university.name
      .toLocaleLowerCase('tr-TR')
      .includes(searchText.toLocaleLowerCase('tr-TR'))
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.title}>Azerbaycan Üniversiteleri</Text>
        <Text style={styles.subtitle}>Üniversite Rehberi</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Üniversite ara..."
          placeholderTextColor="#64748B"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <View style={styles.listArea}>
        <Text style={styles.listTitle}>Üniversiteler</Text>

        {isLoading ? (
          <ActivityIndicator size="large" color="#1D4ED8" style={{ marginTop: 32 }} />
        ) : error ? (
          <View style={{ alignItems: 'center', marginTop: 32 }}>
            <Text style={{ color: '#DC2626', marginBottom: 12 }}>{error}</Text>
            <TouchableOpacity
              onPress={() => loadUniversities(false)}
              style={{ backgroundColor: '#1D4ED8', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 }}
            >
              <Text style={{ color: '#FFF', fontWeight: '600' }}>Tekrar Dene</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={filteredUniversities}
            keyExtractor={(item) => item.name}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={() => loadUniversities(true)}
              />
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate('Detail', { university: item })}
              >
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.domain}>
                  {item.domains?.[0] || 'Alan adı yok'}
                </Text>
                {item['state-province'] ? (
                  <Text style={styles.location}>
                    Bölge: {item['state-province']}
                  </Text>
                ) : null}
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    backgroundColor: '#0C4A6E',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 18,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },

  subtitle: {
    color: '#BAE6FD',
    fontSize: 14,
    marginTop: 4,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    color: '#0F172A',
    fontSize: 16,
    marginTop: 18,
    minHeight: 48,
    paddingHorizontal: 14,
  },

  listArea: {
    flex: 1,
    padding: 16,
  },

  listTitle: {
    color: '#475569',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    padding: 16,
  },

  cardTitle: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '700',
  },

  domain: {
    color: '#0369A1',
    fontSize: 14,
    marginTop: 7,
  },

  location: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 4,
  },
});