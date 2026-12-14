import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

//Kalici veri icin kullanilan depo anahtari
const STORAGE_KEY = 'tercih_listem';

export default function UniversityDetailScreen({ route }) {
  const { university } = route.params;
  const [isSaved, setIsSaved] = useState(false);

  const website = university.web_pages?.[0];
  const domainsText = university.domains?.join(', ') || 'Alan adı yok';

  //Sayfa acildiginda universitenin kayitli olup olmadigini kontrol eder
  useEffect(() => {
    const checkSaved = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        const list = json ? JSON.parse(json) : [];
        setIsSaved(list.some((item) => item.name === university.name));
      } catch (e) {
        console.log('Okuma hatası:', e);
      }
    };
    checkSaved();
  }, [university.name]);

  //Universiteyi tercih listesine ekler veya listeden cikarir
  const toggleSave = async () => {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      const list = json ? JSON.parse(json) : [];

      let updatedList;
      if (isSaved) {
        updatedList = list.filter((item) => item.name !== university.name);
      } else {
        updatedList = [...list, university];
      }

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
      setIsSaved(!isSaved);
    } catch (e) {
      console.log('Kaydetme hatası:', e);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.nameCard}>
          <Text style={styles.name}>{university.name}</Text>
          {university['state-province'] ? (
            <Text style={styles.location}>{university['state-province']}</Text>
          ) : null}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Ülke</Text>
          <Text style={styles.value}>{university.country}</Text>

          <Text style={styles.label}>Alan adları</Text>
          <Text style={styles.value}>{domainsText}</Text>

          <Text style={styles.label}>Web sitesi</Text>
          <Text style={styles.value}>{website || 'Web sitesi yok'}</Text>
        </View>

        {website ? (
          <Pressable
            style={styles.websiteButton}
            onPress={() => Linking.openURL(website)}
          >
            <Text style={styles.buttonText}>Web sitesini aç</Text>
          </Pressable>
        ) : null}

        <Pressable
          style={[
            styles.preferenceButton,
            isSaved && { backgroundColor: '#DC2626' },
          ]}
          onPress={toggleSave}
        >
          <Text style={styles.buttonText}>
            {isSaved ? 'Tercih listemden çıkar' : 'Tercih listeme ekle'}
          </Text>
        </Pressable>
      </ScrollView>
    </View>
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