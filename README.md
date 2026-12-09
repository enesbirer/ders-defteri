# Ders Defteri — Öğrenci Ders ve Görev Takip Uygulaması

Üniversite öğrencilerinin derslerini, ödevlerini, sınav hazırlıklarını ve günlük akademik görevlerini tek bir sade ekrandan planlayıp takip edebilmeleri için geliştirilmiş React tabanlı web uygulamasıdır.

> **Eğitim Programı:** TNC Group Software Persona Yazılım / Kariyer Merkezi — 20. Dönem Web Geliştirme (JavaScript) Projesi

## Projenin Amacı

Üniversite öğrencileri dönem boyunca birden fazla derse ait ödev, laboratuvar çalışması, vize/final hazırlığı ve sunum teslimini aynı anda yürütmek zorunda kalır. **Ders Defteri**, karmaşık araçlara veya üyelik gerektiren sistemlere ihtiyaç duymadan tüm bu görevlerin tek bir yerden eklenmesini, önceliklendirilmesini, filtrelenmesini ve tarayıcı hafızasında kalıcı olarak takip edilmesini sağlar.

## Kullanılan Teknolojiler

- **React 18** (Functional Components & Hooks: `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`)
- **JavaScript (ES2022+)** ve JSDoc tip tanımlamaları
- **Vite 6** (Geliştirme sunucusu ve üretim derlemesi)
- **HTML5** (Anlamsal etiketler ve erişilebilirlik nitelikleri)
- **Pure CSS** (CSS değişkenleri, Grid/Flexbox tabanlı duyarlı tasarım)
- **LocalStorage API** (Sunucusuz, kalıcı yerel veri saklama)

## Temel Özellikler

- **Genel Bakış (Dashboard):** Toplam, devam eden, tamamlanan ve yaklaşan teslim sayılarını gösteren özet kartlar; dinamik tamamlanma oranı ilerleme çubuğu; teslim tarihine göre sıralı yaklaşan görevler ve ders bazlı görev dağılımı.
- **Tam CRUD Görev Yönetimi:** Başlık, ders/kategori, açıklama, son teslim tarihi, öncelik (`Düşük`, `Orta`, `Yüksek`) ve durum (`Devam Ediyor`, `Tamamlandı`) alanlarıyla görev oluşturma, düzenleme, tek tıkla tamamlama ve onay penceresi ile silme.
- **Form Doğrulaması:** Başlık ve son teslim tarihi alanları için anlık doğrulama ve Türkçe uyarı mesajları.
- **Arama ve Filtreleme:** Görev adı/ders/açıklama araması; `Tümü`, `Devam Ediyor`, `Tamamlandı` durum sekmeleri; öncelik filtresi ve tarihe göre sıralama.
- **Kalıcı ve Güvenli Veri Saklama:** Tüm değişiklikler tarayıcının `LocalStorage` alanında saklanır. İlk açılışta örnek görevler yüklenir; bozuk JSON verisi durumunda uygulama çökmeden güvenli varsayılan verilerle açılır.
- **Duyarlı Tasarım:** Masaüstü ve mobil cihazlarda taşma olmadan çalışan sade arayüz.

## Kurulum Talimatları

Projeyi yerel ortamınızda çalıştırmak için bilgisayarınızda **Node.js (v18 veya üzeri)** kurulu olmalıdır.

1. Depoyu klonlayın veya proje klasörüne geçin:

```bash
git clone https://github.com/<KULLANICI_ADI>/ders-defteri.git
cd ders-defteri
```

2. Bağımlılıkları yükleyin:

```bash
npm install
```

## Yerel Ortamda Çalıştırma Komutları

- **Geliştirme sunucusunu başlatmak için:**

```bash
npm run dev
```

- **Üretim derlemesi (build) almak için:**

```bash
npm run build
```

- **Üretim derlemesini yerelde önizlemek için:**

```bash
npm run preview
```

## Bağlantılar

- **GitHub Deposu:** _(Yayınlandıktan sonra buraya eklenecek: `https://github.com/<KULLANICI_ADI>/ders-defteri`)_
- **Canlı Yayın (Netlify):** _(Yayınlandıktan sonra buraya eklenecek: `https://<PROJE_ADI>.netlify.app`)_
