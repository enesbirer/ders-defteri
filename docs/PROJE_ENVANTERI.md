# Proje Envanteri — Ders Defteri

## 1. Proje Adı

**Ders Defteri** — Öğrenci Ders ve Görev Takip Uygulaması

## 2. Projenin Amacı ve Çözmeye Çalıştığı Problem

Üniversite öğrencileri akademik dönem boyunca farklı derslerden gelen ödevleri, laboratuvar teslimlerini, vize/final hazırlıklarını ve proje sunumlarını aynı anda takip etmek durumundadır. Not uygulamalarına veya dağınık listelere yazılan görevler kolayca gözden kaçabilmekte, yaklaşan teslim tarihleri ile öncelikler bir arada görülememektedir.

**Ders Defteri**, herhangi bir arka uç sunucusu veya üyelik gerektirmeden, öğrencinin tüm ders görevlerini tek bir ekranda düzenli biçimde kaydetmesini, önceliklendirmesini, yaklaşan teslimleri izlemesini ve ilerleme oranını görmesini sağlayarak bu dağınıklığı ortadan kaldırmayı amaçlar.

## 3. Hedef Kullanıcı Kitlesi

- Üniversite ve yüksekokul öğrencileri
- Birden fazla dersin ödev, sınav ve proje teslimlerini tek yerden takip etmek isteyen öğrenciler
- Üyelik veya kurulum gerektirmeyen, hızlı ve sade çalışan bir görev defteri arayan kullanıcılar

## 4. Kullanılan Teknolojiler

- **React 18 (`react`, `react-dom`):** Fonksiyonel bileşen mimarisi ve Hook tabanlı durum yönetimi (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`)
- **JavaScript (ES2022+) & JSDoc:** TypeScript kullanılmadan, `src/Interfaces/taskTypes.js` içinde JSDoc tip tanımlamalarıyla düzenli veri modelleri
- **Vite 6:** Hızlı geliştirme sunucusu ve optimize edilmiş üretim derlemesi (`dist/`)
- **HTML5:** Semantik sayfa yapısı ve erişilebilir modal/form etiketleri
- **Pure CSS:** Harici CSS kütüphanesi olmadan, CSS değişkenleri (`variables.css`), Flexbox ve Grid ile duyarlı tasarım
- **LocalStorage API:** Tarayıcı üzerinde kalıcı veri saklama ve bozuk veri kurtarma mekanizması

## 5. Proje Özellikleri

- **Genel Bakış (Dashboard) Ekranı:**
  - Toplam görev, devam eden görev, tamamlanan görev ve önümüzdeki 7 günlük yaklaşan teslim sayılarını gösteren dinamik `StatCard` bileşenleri
  - Gerçek görev verilerinden otomatik hesaplanan yüzdelik tamamlanma oranı ve ilerleme çubuğu
  - Teslim tarihine göre en yakın aktif görevlerin listesi
  - Ders bazlı aktif/toplam görev dağılımı özeti
- **Görev Yönetimi (CRUD):**
  - Görev başlığı, ders/kategori, açıklama, son teslim tarihi, öncelik (`Düşük`, `Orta`, `Yüksek`) ve durum (`Devam Ediyor`, `Tamamlandı`) alanları
  - Ders alanı için yaygın üniversite derslerini öneren `<datalist>` desteği ve serbest metin girişi
  - Tek tıkla görev durumunu `Tamamlandı` / `Devam Ediyor` olarak değiştirme
- **Arama, Filtreleme ve Sıralama:**
  - Görev başlığı, ders adı ve açıklama içinde anlık Türkçe arama
  - `Tümü`, `Devam Ediyor` ve `Tamamlandı` durum sekmeleri
  - Önceliğe göre filtreleme ve sol kenar şeridi + etiket ile görsel öncelik ayrımı
  - Teslim tarihine göre artan/azalan sıralama
- **Veri Kalıcılığı ve Hata Toleransı:**
  - İlk açılışta ekranın boş görünmemesi için 6 adet gerçekçi örnek öğrenci görevi
  - Kullanıcı tüm görevleri silerse örnek görevlerin tekrar yüklenmesini engelleyen başlatma bayrağı
  - LocalStorage verisi bozulduğunda veya geçersiz JSON içerdiğinde uygulamanın çökmeden güvenli varsayılan verilere dönmesi ve kullanıcıyı uyarması
- **Kullanıcı Geri Bildirimi:**
  - İşlem sonuçları için sağ alt köşede `Toast` bildirimleri
  - Yanlışlıkla silmeyi önleyen `ConfirmDialog` onay penceresi

## 6. Dosya ve Klasör Yapısı

```text
ders-defteri/
├── docs/
│   ├── PROJE_ENVANTERI.md
│   └── screenshots/
│       └── uygulama-ekrani.png
├── src/
│   ├── Components/
│   │   ├── ConfirmDialog.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskFormModal.jsx
│   │   └── Toast.jsx
│   ├── Interfaces/
│   │   └── taskTypes.js
│   ├── Pages/
│   │   ├── CompletedPage.jsx
│   │   ├── DashboardPage.jsx
│   │   └── TasksPage.jsx
│   ├── Services/
│   │   ├── storageService.js
│   │   └── taskHelpers.js
│   ├── Styles/
│   │   ├── components.css
│   │   ├── global.css
│   │   ├── layout.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── netlify.toml
├── package.json
├── README.md
└── vite.config.js
```

## 7. CRUD İşlemlerinin Açıklaması

- **Oluşturma (Create):** Üst başlıktaki **Yeni Görev** düğmesi `TaskFormModal` bileşenini açar. `handleSaveTask` fonksiyonu form doğrulamasından geçen verileri `buildNewTask` ile benzersiz `id` ve zaman damgalarıyla nesneye dönüştürür, listenin başına ekler ve `saveTasks` aracılığıyla `LocalStorage` alanına yazar.
- **Listeleme (Read):** Uygulama açılışında `loadTasks` `LocalStorage` verisini okuyup `sanitizeTask` ile doğrular. Görevler `DashboardPage`, `TasksPage` ve `CompletedPage` sayfalarında `sortTasksByDueDate` ve `filterTasks` yardımcılarıyla işlenerek `TaskCard` bileşenleri halinde sunulur.
- **Güncelleme (Update):** `TaskCard` üzerindeki düzenle düğmesi tıklandığında ilgili görev `editingTask` olarak `TaskFormModal` bileşenine aktarılır ve tüm form alanları otomatik dolar. Kaydedildiğinde `applyTaskUpdates` ile güncellenip `LocalStorage` senkronize edilir. Ayrıca görev kartındaki onay kutusu `handleToggleTaskStatus` ile görevi doğrudan `Tamamlandı` veya `Devam Ediyor` durumuna geçirir.
- **Silme (Delete):** `TaskCard` üzerindeki sil düğmesi doğrudan silme yapmaz; `ConfirmDialog` onay penceresini açar. Kullanıcı **Evet, Sil** seçeneğini onayladığında `handleConfirmDelete` görevi listeden çıkarır ve `LocalStorage` günceller.

## 8. Geliştirme Aşamaları

1. **Proje İskeleti ve Yapılandırma:** Vite + ReactJS (JavaScript) kurulumu, klasör yapısının oluşturulması, `netlify.toml` ve `index.html` yapılandırması.
2. **Veri Modeli ve Servis Katmanı:** `taskTypes.js` içinde JSDoc tanımlamaları; `storageService.js` içinde güvenli `LocalStorage` okuma/yazma ve bozuk veri kurtarma; `taskHelpers.js` içinde tarih hesaplama, sıralama, filtreleme ve istatistik fonksiyonları.
3. **Tasarım Sistemi (Pure CSS):** Kırık beyaz/krem arka plan, koyu antrasit metinler, adaçayı yeşili ana vurgu ve ölçülü kiremit ikincil vurgu renkleriyle duyarlı stil dosyalarının yazılması.
4. **Bileşen ve Sayfa Geliştirme:** 8 arayüz bileşeninin ve 3 sayfanın geliştirilmesi, `App.jsx` içinde durum ve bildirim akışlarının bağlanması.
5. **Test, Doğrulama ve Derleme:** Tarayıcı otomasyonu ile uçtan uca fonksiyonel testler, mobil taşma kontrolü, bozuk veri testi ve `npm run build` doğrulaması.

## 9. Test Senaryoları ve Gerçekleştirilen Test Sonuçları

Aşağıdaki testlerin tamamı `npm run dev` ile çalışan uygulama üzerinde Puppeteer + Headless Chrome aracılığıyla **gerçek tarayıcı oturumunda** çalıştırılarak doğrulanmıştır:

| No | Test Senaryosu | Beklenen Sonuç | Gerçekleşen Sonuç |
| --- | --- | --- | --- |
| 1 | İlk açılış örnek verileri ve istatistikler | 6 örnek görev, 4 devam eden, 2 tamamlanan, %33 ilerleme | **Başarılı** (`Kartlar=["6","4","2","4"], Oran=%33`) |
| 2 | Form doğrulaması (boş başlık) | Başlık boşken kayıt engellenmeli ve uyarı gösterilmeli | **Başarılı** (`"Görev başlığı boş bırakılamaz."`) |
| 3 | Görev ekleme (Create) | Yeni görev eklenmeli, sayaçlar artmalı | **Başarılı** (Toplam 7, Devam Eden 5) |
| 4 | Görev listeleme (Read) | Tüm görevler tarihe göre sıralı listelenmeli | **Başarılı** (7 görev listelendi) |
| 5 | Görev güncelleme (Update) | Düzenleme formu mevcut veriyle dolmalı ve değişiklik kaydedilmeli | **Başarılı** (Form ön-dolumu ve güncelleme doğrulandı) |
| 6 | Görevi tamamlandı işaretleme | Onay kutusu ile durum `Tamamlandı` olmalı | **Başarılı** |
| 7 | Arama ve durum filtreleme | Sekme + arama metni doğru görevleri getirmeli | **Başarılı** (`Tamamlandı` sekmesi ve arama sonucu eşleşti) |
| 8 | Görev silme (Delete) | Onay penceresi açılmalı ve onay sonrası görev silinmeli | **Başarılı** |
| 9 | Sayfa yenileme kalıcılığı | Eklenen görev `F5` / yeniden yükleme sonrası korunmalı | **Başarılı** |
| 10 | Bozuk LocalStorage kurtarma | Geçersiz JSON verisinde çökmeden varsayılana dönmeli ve uyarmalı | **Başarılı** (6 güvenli varsayılan görev ve uyarı bildirimi) |
| 11 | Mobil görünüm ve çekmece menü | 390px genişlikte yatay taşma olmamalı ve menü açılmalı | **Başarılı** (`scrollWidth=390 <= innerWidth=390`) |
| 12 | Konsol ve çalışma zamanı hataları | Konsol hatası ve yakalanmamış sayfa hatası olmamalı | **Başarılı** (`consoleErrors=0, pageErrors=0`) |

Ayrıca `npm run build` komutu çalıştırılmış ve `dist/` klasörüne hatasız üretim derlemesi alınmıştır.

## 10. Proje Ekran Görüntüsü

![Ders Defteri Uygulama Ekranı](./screenshots/uygulama-ekrani.png)

## 11. GitHub Bağlantısı

- **GitHub Repository:** _(Kullanıcı tarafından GitHub CLI / Git push sonrası güncellenecektir: `https://github.com/enesbirer/ders-defteri`)_

## 12. Canlı Yayın Bağlantısı

- **Netlify Canlı URL:** _(Kullanıcı tarafından Netlify yayını sonrası güncellenecektir)_

## 13. Sonuç ve Değerlendirme

**Ders Defteri**, belirlenen tüm fonksiyonel, teknik ve görsel tasarım kriterlerini karşılayacak şekilde Pure CSS ve ReactJS (JavaScript) ile tamamlanmıştır. Harici UI kütüphanesi veya sunucu bağımlılığı kullanılmadan hafif, hızlı açılan ve mobil cihazlarda sorunsuz çalışan bir öğrenci görev takip deneyimi elde edilmiştir. Tüm CRUD işlemleri, arama/filtreleme akışları ve bozuk `LocalStorage` kurtarma senaryosu gerçek tarayıcı testleriyle doğrulanmıştır.
