import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react'; //useCallback ve useEffect kullanilacak
import {
  ActivityIndicator,  //Kullanilacaklar
  FlatList,           //Kullanilacaklar
  RefreshControl,     //Kullanilacaklar
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import UniversityDetailScreen from './screens/UniversityDetailScreen';

// const universities = [
//   {
//     id: '1',
//     name: 'Baku State University',
//     domain: 'bsu.edu.az',
//     city: 'Bakü',
//   },
//   {
//     id: '2',
//     name: 'ADA University',
//     domain: 'ada.edu.az',
//     city: 'Bakü',
//   },
//   {
//     id: '3',
//     name: 'Azerbaijan Technical University',
//     domain: 'aztu.edu.az',
//     city: 'Bakü',
//   },
//   {
//     id: '4',
//     name: 'Khazar University',
//     domain: 'khazar.org',
//     city: 'Bakü',
//   },
//   {
//     id: '5',
//     name: 'Azerbaijan Medical University',
//     domain: 'amu.edu.az',
//     city: 'Bakü',
//   },
//   {
//     id: '6',
//     name: 'Azerbaijan Medical University',
//     domain: 'amu.edu.az',
//     city: 'Bakü',
//   },
//   {
//     id: '7',
//     name: 'Azerbaijan Medical University',
//     domain: 'amu.edu.az',
//     city: 'Bakü',
//   },
//   {
//     id: '8',
//     name: 'Azerbaijan Medical University',
//     domain: 'amu.edu.az',
//     city: 'Bakü',
//   },
// ];

const UNIVERSITIES_URL = //API adresi
  'https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json';


  
export default function App() {

  const [universities, setUniversities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const [searchText, setSearchText] = useState('');

const loadUniversities = useCallback(async (isPullToRefresh = false) => {
    if (isPullToRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }

    setError('');

    try {
      const response = await fetch(UNIVERSITIES_URL);

      if (!response.ok) {
        throw new Error('Veri alınamadı.');
      }

      const data = await response.json();

      const azerbaijanUniversities = data.filter(
        (university) => university.alpha_two_code === 'AZ'
      );

      setUniversities(azerbaijanUniversities);
    } catch (error) {
      setError('Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
  loadUniversities();
}, [loadUniversities]);

  const filteredUniversities = universities.filter((university) =>
    university.name
      .toLocaleLowerCase('tr-TR')
      .includes(searchText.toLocaleLowerCase('tr-TR'))
  );

  return (

    <UniversityDetailScreen />

    // <SafeAreaProvider>
    //   <SafeAreaView style={styles.container} edges={['top']}>
    //     <StatusBar style="light" />

    //     {/* Arama menüsü */}
    //     <View style={styles.header}>
    //       <Text style={styles.title}>Azerbaycan Üniversiteleri</Text>
    //       <Text style={styles.subtitle}>Üniversite Rehberi</Text>

    //       <TextInput
    //         style={styles.searchInput}
    //         placeholder="Üniversite ara..."
    //         placeholderTextColor="#64748B"
    //         value={searchText}
    //         onChangeText={setSearchText}
    //       />
    //     </View>

    //     {/* Üniversite kartlarının listelendiği alan */}
    //     <View style={styles.listArea}>
    //       <Text style={styles.listTitle}>Üniversiteler</Text>

    //       <ScrollView showsVerticalScrollIndicator={false}>
    //         {filteredUniversities.map((university) => (
    //           <View style={styles.card} key={university.name}>
    //             <Text style={styles.cardTitle}>{university.name}</Text>

    //             <Text style={styles.domain}>
    //               {university.domains?.[0] || 'Alan adı yok'}
    //             </Text>

    //             {university['state-province'] ? (
    //               <Text style={styles.location}>
    //                 Bölge: {university['state-province']}
    //               </Text>
    //             ) : null}
    //           </View>
    //         ))}
    //       </ScrollView>
    //     </View>
    //   </SafeAreaView>
    // </SafeAreaProvider>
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