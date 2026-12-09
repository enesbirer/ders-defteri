/**
 * @typedef {import('../Interfaces/taskTypes').Task} Task
 * @typedef {import('../Interfaces/taskTypes').TaskFormData} TaskFormData
 * @typedef {import('../Interfaces/taskTypes').TaskPriority} TaskPriority
 * @typedef {import('../Interfaces/taskTypes').TaskStatus} TaskStatus
 */

import { getLocalDateString, parseLocalDate } from './taskHelpers';

const TASKS_STORAGE_KEY = 'ders_defteri_tasks_v1';
const INITIALIZED_STORAGE_KEY = 'ders_defteri_initialized_v1';

const VALID_PRIORITIES = new Set(['low', 'medium', 'high']);
const VALID_STATUSES = new Set(['in_progress', 'completed']);

/**
 * Benzersiz görev kimliği üretir.
 * @returns {string}
 */
export function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * İlk kullanımda ekranın boş kalmaması için gerçekçi örnek öğrenci görevleri üretir.
 * @returns {Task[]}
 */
export function createSampleTasks() {
  const now = new Date().toISOString();

  return [
    {
      id: 'sample-1',
      title: 'İkili Arama Ağacı (BST) Laboratuvar Ödevi',
      course: 'Veri Yapıları ve Algoritmalar',
      description: 'Ekleme, silme ve inorder/preorder dolaşma fonksiyonlarını C veya JavaScript ile yazıp test senaryolarını ekle.',
      dueDate: getLocalDateString(1),
      priority: 'high',
      status: 'in_progress',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sample-2',
      title: 'Vize Öncesi Özdeğer ve Özvektör Tekrarı',
      course: 'Lineer Cebir',
      description: '3. ve 4. bölüm sonu alıştırmalarından en az 12 soru çöz ve formül özetini çıkar.',
      dueDate: getLocalDateString(2),
      priority: 'high',
      status: 'in_progress',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sample-3',
      title: 'React Bileşen Mimarisi Sunum Taslağı',
      course: 'Web Programlama',
      description: 'State yönetimi, kontrollü formlar ve LocalStorage kalıcılığı bölümleri için örnek slaytları düzenle.',
      dueDate: getLocalDateString(4),
      priority: 'medium',
      status: 'in_progress',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sample-4',
      title: 'Normalizasyon (1NF - 3NF) Alıştırma Kağıdı',
      course: 'Veritabanı Sistemleri',
      description: 'Verilen öğrenci kayıt tablosunu 3. normal forma kadar ayrıştırıp ER diyagramını çiz.',
      dueDate: getLocalDateString(6),
      priority: 'low',
      status: 'in_progress',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sample-5',
      title: 'Gereksinim Analizi ve Kullanım Senaryoları Raporu',
      course: 'Yazılım Mühendisliği',
      description: 'Proje paydaşları, fonksiyonel gereksinimler ve kullanım senaryosu diyagramı PDF olarak sisteme yüklendi.',
      dueDate: getLocalDateString(-1),
      priority: 'medium',
      status: 'completed',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'sample-6',
      title: 'Akademik Okuma Parçası Kelime Notları',
      course: 'İngilizce II',
      description: 'Haftalık makale özeti ve 25 yeni akademik terim için tekrar kartları tamamlandı.',
      dueDate: getLocalDateString(-3),
      priority: 'low',
      status: 'completed',
      createdAt: now,
      updatedAt: now,
    },
  ];
}

/**
 * Dış kaynaktan gelen ham bir görev nesnesini doğrular ve temizler.
 * Geçersizse null döndürür.
 * @param {unknown} raw
 * @returns {Task | null}
 */
export function sanitizeTask(raw) {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const candidate = /** @type {Record<string, unknown>} */ (raw);
  const title = typeof candidate.title === 'string' ? candidate.title.trim() : '';
  if (!title) {
    return null;
  }

  const course =
    typeof candidate.course === 'string' && candidate.course.trim()
      ? candidate.course.trim()
      : 'Genel';

  const description = typeof candidate.description === 'string' ? candidate.description.trim() : '';

  const dueDate =
    typeof candidate.dueDate === 'string' && parseLocalDate(candidate.dueDate)
      ? candidate.dueDate
      : getLocalDateString(0);

  /** @type {TaskPriority} */
  const priority = VALID_PRIORITIES.has(/** @type {string} */ (candidate.priority))
    ? /** @type {TaskPriority} */ (candidate.priority)
    : 'medium';

  /** @type {TaskStatus} */
  const status = VALID_STATUSES.has(/** @type {string} */ (candidate.status))
    ? /** @type {TaskStatus} */ (candidate.status)
    : 'in_progress';

  const id =
    typeof candidate.id === 'string' && candidate.id.trim()
      ? candidate.id.trim()
      : generateTaskId();

  const fallbackIso = new Date().toISOString();
  const createdAt =
    typeof candidate.createdAt === 'string' && !Number.isNaN(Date.parse(candidate.createdAt))
      ? candidate.createdAt
      : fallbackIso;

  const updatedAt =
    typeof candidate.updatedAt === 'string' && !Number.isNaN(Date.parse(candidate.updatedAt))
      ? candidate.updatedAt
      : createdAt;

  return {
    id,
    title,
    course,
    description,
    dueDate,
    priority,
    status,
    createdAt,
    updatedAt,
  };
}

/**
 * Görev dizisini LocalStorage'a güvenli biçimde kaydeder.
 * @param {Task[]} tasks
 * @returns {boolean}
 */
export function saveTasks(tasks) {
  try {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    localStorage.setItem(INITIALIZED_STORAGE_KEY, 'true');
    return true;
  } catch (error) {
    console.error('Görevler LocalStorage alanına kaydedilemedi:', error);
    return false;
  }
}

/**
 * Görevleri LocalStorage'dan okur (yan etkisiz).
 * İlk açılışta örnek görevleri döndürür; bozuk veri durumunda güvenli varsayılana döner.
 * @returns {{ tasks: Task[], recoveredFromCorruption: boolean, needsSave: boolean }}
 */
export function loadTasks() {
  try {
    const rawTasks = localStorage.getItem(TASKS_STORAGE_KEY);
    const isInitialized = localStorage.getItem(INITIALIZED_STORAGE_KEY) === 'true';

    if (rawTasks === null) {
      if (!isInitialized) {
        return { tasks: createSampleTasks(), recoveredFromCorruption: false, needsSave: true };
      }
      return { tasks: [], recoveredFromCorruption: false, needsSave: false };
    }

    const parsed = JSON.parse(rawTasks);
    if (!Array.isArray(parsed)) {
      return { tasks: createSampleTasks(), recoveredFromCorruption: true, needsSave: true };
    }

    const sanitized = parsed.map(sanitizeTask).filter(Boolean);
    const hadInvalidItems = sanitized.length !== parsed.length;

    return {
      tasks: sanitized,
      recoveredFromCorruption: hadInvalidItems,
      needsSave: hadInvalidItems,
    };
  } catch (error) {
    console.warn('LocalStorage verisi okunamadı, güvenli varsayılan veriler yüklendi.', error);
    return { tasks: createSampleTasks(), recoveredFromCorruption: true, needsSave: true };
  }
}

/**
 * Form verisinden yeni bir görev nesnesi oluşturur.
 * @param {TaskFormData} formData
 * @returns {Task}
 */
export function buildNewTask(formData) {
  const now = new Date().toISOString();
  return {
    id: generateTaskId(),
    title: formData.title.trim(),
    course: formData.course.trim() || 'Genel',
    description: formData.description.trim(),
    dueDate: formData.dueDate || getLocalDateString(0),
    priority: VALID_PRIORITIES.has(formData.priority) ? formData.priority : 'medium',
    status: VALID_STATUSES.has(formData.status) ? formData.status : 'in_progress',
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Mevcut görevi form verileriyle günceller.
 * @param {Task} existingTask
 * @param {TaskFormData} formData
 * @returns {Task}
 */
export function applyTaskUpdates(existingTask, formData) {
  return {
    ...existingTask,
    title: formData.title.trim(),
    course: formData.course.trim() || 'Genel',
    description: formData.description.trim(),
    dueDate: formData.dueDate || existingTask.dueDate,
    priority: VALID_PRIORITIES.has(formData.priority) ? formData.priority : existingTask.priority,
    status: VALID_STATUSES.has(formData.status) ? formData.status : existingTask.status,
    updatedAt: new Date().toISOString(),
  };
}
