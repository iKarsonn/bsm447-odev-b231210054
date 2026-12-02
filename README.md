# bsm447-odev-b231210054
# Azerbaycan Üniversite Rehberi

BSM447 Mobil Uygulama Geliştirme dönem ödevi için React Native ve Expo ile geliştirilen mobil üniversite rehberi uygulaması.

## Öğrenci ve ödev bilgileri

| Alan | Değer |
| --- | --- |
| Öğrenci no | B231210054 |
| Konu | K04 - Üniversite Rehberi |
| Varyant | d - Azerbaycan üniversiteleri |
| Ek kural | Aşağı çekince yenileme |
| Kalıcı veri yöntemi | Planlanıyor: AsyncStorage |

## Projenin amacı

Uygulama, Azerbaycan'daki üniversiteleri listelemeyi, üniversite adına göre aramayı, üniversite ayrıntılarını göstermeyi ve kullanıcı tercihlerini kalıcı olarak saklamayı amaçlar.

Nihai sürümde veri, [Hipo university-domains-list](https://github.com/Hipo/university-domains-list) kaynağından uygulama çalışırken çekilecektir. Yalnızca `alpha_two_code === "AZ"` olan kayıtlar gösterilecektir.

## Mevcut özellikler

- Liste ekranının kullanıcı arayüzü oluşturuldu.
- Örnek üniversite kartları kaydırılabilir listede gösteriliyor.
- Arama kutusu üniversite adına göre büyük/küçük harf duyarsız filtreleme yapıyor.
- `SafeAreaProvider` ve `SafeAreaView` ile çentik ve durum çubuğuna uyum sağlanıyor.

> Not: Mevcut listede API yerine geliştirme aşamasında kullanılan örnek veriler bulunmaktadır.

## Planlanan özellikler

- Canlı API isteği ile Azerbaycan üniversitelerinin çekilmesi.
- `FlatList` ile listeleme ve aşağı çekerek yenileme.
- Bottom Tab Navigator ile Liste ve Tercih listem sekmeleri.
- Stack Navigator ile üniversite Detay ekranı.
- Detayda ülke, alan adları, web sayfaları ve "Web sitesini aç" düğmesi.
- Tercih listesine ekleme/çıkarma.
- Tercih listesinin AsyncStorage ile uygulama kapatılıp açıldığında korunması.
- Boş durum, yüklenme durumu ve bağlantı hatası ekranları.

## Kullanılan teknolojiler

- React Native
- Expo SDK 58
- JavaScript
- `react-native-safe-area-context`

## Kurulum

Projeyi bilgisayarınıza aldıktan sonra bağımlılıkları kurun:

```bash
npm install
```

Geliştirme sunucusunu başlatın:

```bash
npx expo start
```

Ardından QR kodu Expo Go uygulamasıyla okutun veya Android emülatörde çalıştırın.

## Proje yapısı

```text
Rehber/
├── App.js          # Uygulamanın mevcut Liste ekranı
├── app.json        # Expo uygulama ayarları
├── assets/         # Simge ve görsel dosyaları
├── package.json    # Bağımlılıklar ve komutlar
└── README.md       # Proje açıklaması
```

## Teslim öncesi kontrol listesi

- [ ] Uygulama adı ve ikonu kişiselleştirildi.
- [ ] Canlı API verisi kullanılıyor.
- [ ] Liste `FlatList` ile gösteriliyor.
- [ ] Arama büyük/küçük harf duyarsız çalışıyor.
- [ ] Liste, Detay ve Tercih listem ekranları tamamlandı.
- [ ] Aşağı çekince yenileme çalışıyor.
- [ ] Kaydedilen tercihler AsyncStorage ile saklanıyor.
- [ ] Üç ekran görüntüsü eklendi.
- [ ] En fazla bir dakikalık ekran kaydı bağlantısı eklendi.
- [ ] APK bağlantısı eklendi.
