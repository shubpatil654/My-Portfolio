// Simple, ultra-fast IndexedDB storage helper for storing projects, photos, and videos without localStorage 5MB quota limits.

const DB_NAME = 'ShubhamPortfolioDB';
const DB_VERSION = 1;
const STORE_NAME = 'portfolio_store';

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      return reject(new Error('IndexedDB not supported'));
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function idbGet(key, fallbackValue = null) {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(key);

      request.onsuccess = () => {
        resolve(request.result !== undefined ? request.result : fallbackValue);
      };
      request.onerror = () => resolve(fallbackValue);
    });
  } catch (err) {
    try {
      const localVal = localStorage.getItem(key);
      return localVal ? JSON.parse(localVal) : fallbackValue;
    } catch (e) {
      return fallbackValue;
    }
  }
}

export async function idbSet(key, value) {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(value, key);

      request.onsuccess = () => {
        // Also try writing to localStorage as backup if it fits
        try {
          localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
          // Ignore quota error in localStorage since IndexedDB succeeded
        }
        resolve(true);
      };
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Storage quota exceeded in fallback:', e);
      return false;
    }
  }
}
