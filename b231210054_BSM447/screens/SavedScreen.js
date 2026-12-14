import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

//Kalici veri icin kullanilan depo anahtari
const STORAGE_KEY = 'tercih_listem';

export default function SavedScreen({ navigation }) {
  const [savedList, setSavedList] = useState([]);

  //Sekmeye her gecildiginde guncel tercih listesini yukler
  useFocusEffect(
    useCallback(() => {
      const loadSaved = async () => {
        try {
          const json = await AsyncStorage.getItem(STORAGE_KEY);
          setSavedList(json ? JSON.parse(json) : []);
        } catch (e) {
          console.log('Tercih listesi yüklenemedi:', e);
        }
      };
      loadSaved();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Tercih Listem</Text>

      {savedList.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>Henüz tercih eklenmedi.</Text>
        </View>
      ) : (
        <FlatList
          data={savedList}
          keyExtractor={(item) => item.name}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('Detail', { university: item })}
            >
              <Text style={styles.cardTitle}>
                {index + 1}. {item.name}
              </Text>
              <Text style={styles.domain}>
                {item.domains?.[0] || 'Alan adı yok'}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', padding: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#0F172A', marginBottom: 16 },
  emptyBox: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#64748B' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  domain: { fontSize: 14, color: '#1D4ED8', marginTop: 4 },
});