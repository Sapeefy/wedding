const DB_NAME = 'safiyanu_salima_audio_v1';
const STORE_NAME = 'tracks';
const TRACK_KEY = 'background_song';

interface StoredTrack {
  name: string;
  blob: Blob;
}

function openAudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveCustomAudioFile(file: File): Promise<{
  url: string;
  name: string;
}> {
  const db = await openAudioDb();
  const record: StoredTrack = {
    name: file.name,
    blob: file,
  };
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record, TRACK_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
  return {
    url: URL.createObjectURL(file),
    name: file.name,
  };
}

export async function loadCustomAudioFile(): Promise<{
  url: string;
  name: string;
} | null> {
  try {
    const db = await openAudioDb();
    const record = await new Promise<StoredTrack | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(TRACK_KEY);
      req.onsuccess = () => resolve(req.result as StoredTrack | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();
    if (!record?.blob) return null;
    return {
      url: URL.createObjectURL(record.blob),
      name: record.name,
    };
  } catch {
    return null;
  }
}

export async function clearCustomAudioFile(): Promise<void> {
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(TRACK_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignore storage cleanup errors
  }
}
