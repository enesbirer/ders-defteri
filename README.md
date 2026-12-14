# Ders Defteri

Üniversite öğrencilerinin derslerini, ödevlerini, sınav hazırlıklarını ve günlük akademik görevlerini tek bir yerden planlayıp takip edebilmeleri için geliştirilmiş React tabanlı bir web uygulaması.

**Eğitim:** TNC Group – Software Persona Yazılım / Kariyer Merkezi, 20. Dönem  
**Proje:** Web Geliştirme – JavaScript

## Proje Hakkında

Üniversite döneminde farklı derslere ait ödevleri, laboratuvar çalışmalarını, sınav hazırlıklarını ve sunumları aynı anda takip etmek zor olabilir. Ders Defteri, bu görevleri tek ekranda toplamak; önceliklendirmek, düzenlemek ve tamamlanma durumlarını takip etmek için geliştirildi.

Uygulama herhangi bir üyelik veya backend gerektirmez. Görevler tarayıcının LocalStorage alanında saklanır.

## Özellikler

- **Genel Bakış:** Toplam, devam eden, tamamlanan ve yaklaşan görev sayılarını; tamamlanma oranını ve yaklaşan teslimleri gösterir.
- **Görev ekleme:** Başlık, ders, açıklama, son teslim tarihi ve öncelik bilgileriyle yeni görev oluşturur.
- **Görev listeleme:** Kayıtlı görevleri görüntüler ve teslim tarihine göre sıralar.
- **Görev düzenleme:** Var olan görev bilgilerini günceller.
- **Görev silme:** Silme işlemi öncesinde onay ister.
- **Durum takibi:** Görevleri devam ediyor veya tamamlandı olarak işaretler.
- **Arama ve filtreleme:** Görev adı, ders veya açıklamaya göre arama; duruma ve önceliğe göre filtreleme yapar.
- **Yerel veri saklama:** Veriler sayfa yenilendiğinde korunur. Bozuk kayıt verisi durumunda uygulamanın çökmesini önleyen güvenli kontrol bulunur.
- **Duyarlı arayüz:** Masaüstü ve mobil ekranlarda kullanılabilir.

## Kullanılan Teknolojiler

- **React 18** – Fonksiyonel bileşenler ve React Hooks
- **JavaScript (ES2022+)** – Uygulama mantığı
- **Vite 6** – Geliştirme sunucusu ve üretim derlemesi
- **HTML5** – Sayfa yapısı
- **Pure CSS** – Stil, Grid/Flexbox yerleşimi ve responsive tasarım
- **LocalStorage API** – Tarayıcıda kalıcı veri saklama
- **JSDoc** – JavaScript veri yapıları için açıklayıcı tip tanımları

## Proje Yapısı

```text
ders-defteri/
├── docs/
│   ├── screenshots/
│   │   └── uygulama-ekrani.png
│   └── PROJE_ENVANTERI.md
├── src/
│   ├── Components/
│   ├── Interfaces/
│   ├── Pages/
│   ├── Services/
│   └── Styles/
├── index.html
├── netlify.toml
├── package.json
├── vite.config.js
└── README.md
```

## Kurulum

Projeyi yerel ortamda çalıştırmak için **Node.js 18 veya üzeri** gereklidir.

1. Depoyu klonlayın:

   ```bash
   git clone https://github.com/enesbirer/ders-defteri.git
   cd ders-defteri
   ```

2. Bağımlılıkları yükleyin:

   ```bash
   npm install
   ```

3. Geliştirme sunucusunu başlatın:

   ```bash
   npm run dev
   ```

## Diğer Komutlar

Üretim derlemesi oluşturmak için:

```bash
npm run build
```

Üretim derlemesini yerel ortamda önizlemek için:

```bash
npm run preview
```

## Veri Saklama Hakkında

Görevler kullanıcının tarayıcısındaki LocalStorage alanında tutulur. Bu nedenle veriler aynı tarayıcı ve cihazda korunur; farklı cihazlar veya tarayıcılar arasında otomatik senkronizasyon yapılmaz. Tarayıcı verilerinin temizlenmesi kayıtlı görevleri silebilir.

## Ekran Görüntüsü

![Ders Defteri uygulama ekranı](docs/screenshots/uygulama-ekrani.png)

## Proje Bağlantıları

- **GitHub:** [enesbirer/ders-defteri](https://github.com/enesbirer/ders-defteri)
- **Canlı Demo:** [https://ders-defteri.netlify.app/](https://ders-defteri.netlify.app/)

## Proje Envanteri

Projenin amacı, kullanılan teknolojiler, geliştirme adımları ve test bilgileri `docs/PROJE_ENVANTERI.md` dosyasında yer almaktadır.
