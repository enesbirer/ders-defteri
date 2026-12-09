/**
 * Görev öncelik seviyesi.
 * @typedef {'low' | 'medium' | 'high'} TaskPriority
 */

/**
 * Görev durumu.
 * @typedef {'in_progress' | 'completed'} TaskStatus
 */

/**
 * Görev listesi durum filtresi.
 * @typedef {'all' | 'in_progress' | 'completed'} TaskFilter
 */

/**
 * Uygulama içi sayfa rotası.
 * @typedef {'dashboard' | 'tasks' | 'completed'} PageRoute
 */

/**
 * Öğrenci görev veri modeli.
 * @typedef {Object} Task
 * @property {string} id - Benzersiz görev kimliği
 * @property {string} title - Görev başlığı
 * @property {string} course - Ders veya kategori adı
 * @property {string} description - Görev açıklaması
 * @property {string} dueDate - Son teslim tarihi (YYYY-MM-DD)
 * @property {TaskPriority} priority - Öncelik düzeyi
 * @property {TaskStatus} status - Güncel görev durumu
 * @property {string} createdAt - Oluşturulma zamanı (ISO 8601)
 * @property {string} updatedAt - Son güncellenme zamanı (ISO 8601)
 */

/**
 * Görev oluşturma ve düzenleme formu veri modeli.
 * @typedef {Object} TaskFormData
 * @property {string} title - Görev başlığı
 * @property {string} course - Ders veya kategori adı
 * @property {string} description - Açıklama
 * @property {string} dueDate - Son teslim tarihi (YYYY-MM-DD)
 * @property {TaskPriority} priority - Öncelik
 * @property {TaskStatus} status - Durum
 */

/**
 * Genel bakış ekranı için hesaplanan istatistikler.
 * @typedef {Object} DashboardStats
 * @property {number} total - Toplam görev sayısı
 * @property {number} inProgress - Devam eden görev sayısı
 * @property {number} completed - Tamamlanan görev sayısı
 * @property {number} upcomingCount - Önümüzdeki 7 gün içinde teslim edilecek aktif görev sayısı
 * @property {number} overdueCount - Teslim tarihi geçmiş aktif görev sayısı
 * @property {number} completionRate - Yüzdelik tamamlanma oranı (0-100)
 */

/**
 * Bildirim (Toast) veri modeli.
 * @typedef {Object} ToastMessage
 * @property {string} id - Benzersiz bildirim kimliği
 * @property {string} message - Kullanıcıya gösterilecek mesaj
 * @property {'success' | 'info' | 'warning' | 'error'} type - Bildirim türü
 */

/** @type {Record<TaskPriority, string>} */
export const PRIORITY_LABELS = {
  low: 'Düşük',
  medium: 'Orta',
  high: 'Yüksek',
};

/** @type {Record<TaskPriority, number>} */
export const PRIORITY_WEIGHT = {
  high: 3,
  medium: 2,
  low: 1,
};

/** @type {Record<TaskStatus, string>} */
export const STATUS_LABELS = {
  in_progress: 'Devam Ediyor',
  completed: 'Tamamlandı',
};

/** @type {string[]} */
export const SUGGESTED_COURSES = [
  'Veri Yapıları ve Algoritmalar',
  'Web Programlama',
  'Lineer Cebir',
  'Veritabanı Sistemleri',
  'Yazılım Mühendisliği',
  'İşletim Sistemleri',
  'İngilizce II',
  'Genel',
];
