# Azerbaycan Üniversite Rehberi

BSM447 Mobil Uygulama Geliştirme dönem ödevi için React Native ve Expo ile geliştirilen 3 ekranlı mobil üniversite rehberi uygulaması.

## Öğrenci ve Ödev Bilgileri

| Alan | Değer |
| :--- | :--- |
| **Öğrenci No** | `B231210054` |
| **Konu** | K04 - Üniversite Rehberi |
| **Varyant** | d - Azerbaycan üniversiteleri (`alpha_two_code === "AZ"`) |
| **Ek Kural** | 1 - Aşağı çekince yenileme (`RefreshControl`) |
| **Kalıcı Veri Yöntemi** | `AsyncStorage` (`@react-native-async-storage/async-storage`) |

## Projenin Amacı
Uygulama, [Hipo university-domains-list](https://github.com/Hipo/university-domains-list) JSON kaynağından Azerbaycan'daki üniversiteleri (`alpha_two_code === "AZ"`) çalışma anında çeker; üniversite adına göre arama yapmayı, detayları inceleyip resmi web sitesine gitmeyi ve kullanıcı tercihlerini kalıcı olarak saklamayı sağlar.

## Uygulama Özellikleri
- **Liste Ekranı (`UniversityListScreen.js`):** Canlı API verisini `fetch` + `useEffect` ile çeker, `FlatList` (`keyExtractor` ile) üzerinden listeler. Üstteki arama kutusu büyük/küçük harfe duyarsız filtreleme yapar. `RefreshControl` ile aşağı çekince yenileme, yüklenme (`ActivityIndicator`) ve hata/tekrar dene ekranı bulunur.
- **Navigasyon (`App.js`):** `Bottom Tab Navigator` ile **Liste** ve **Tercih Listem** sekmeleri; `Stack Navigator` ile bunların üstünde açılan **Detay** ekranı.
- **Detay Ekranı (`UniversityDetailScreen.js`):** Seçilen kaydı `route.params` ile alır; ülke, bölge, alan adları ve web sitesini gösterir. **"Web sitesini aç"** (`Linking.openURL`) ve **"Tercih listeme ekle / çıkar"** düğmelerini içerir.
- **Tercih Listem (`SavedScreen.js`):** Kaydedilen üniversiteleri `AsyncStorage` ile uygulama kapatılıp açıldığında da korur ve **sıra numarasıyla (`1.`, `2.`, ...)** listeler.

## Kullanılan Teknolojiler
- React Native & Expo SDK 58 (JavaScript)
- `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/native-stack`
- `@react-native-async-storage/async-storage`
- `@expo/vector-icons`, `react-native-safe-area-context`

## Kurulum
```bash
npm install
npx expo start
```
Ardından QR kodu Expo Go uygulamasıyla okutun veya Android emülatörde çalıştırın.

## Proje Yapısı
```text
Rehber/
├── App.js                             # Bottom Tab + Stack navigasyon yapısı
├── app.json                           # Expo uygulama adı ve özel ikon ayarları
├── assets/                            # Uygulama ikonu ve görseller
├── package.json                       # Bağımlılıklar ve komutlar
├── README.md                          # Proje açıklaması
└── screens/
    ├── UniversityListScreen.js        # API'den veri çekme, arama ve liste
    ├── UniversityDetailScreen.js      # Üniversite detayı, web sitesi ve kaydetme
    └── SavedScreen.js                 # Kalıcı Tercih Listem ekranı
```

## Bağlantılar
- **Ekran Kaydı (En fazla 1 dakika):** `[https://drive.google.com/file/d/1YPuOjeODpkqRSLlKVfOLzCJMw3Y89irg/view?usp=drive_link]`

## Ekran Görüntüleri
### Liste Ekranı
<img width="300" height="700" alt="Liste" src="https://github.com/user-attachments/assets/d403844f-b066-4865-961f-7c5ec22ce3bd" />


### Detay Ekranı
<img width="300" height="700" alt="Detay" src="https://github.com/user-attachments/assets/6ca90d27-0977-4b93-8092-719ddb576b51" />


### Tercih Listem
<img width="300" height="700" alt="Tercih" src="https://github.com/user-attachments/assets/3db4183d-db9e-446a-ac93-ba6df64b816c" />
