// lib/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = 'growlock:';

export async function save(key: string, value: any) {
  try {
    const raw = JSON.stringify(value);
    await AsyncStorage.setItem(PREFIX + key, raw);
  } catch (e) {
    console.error('Storage save error', e);
  }
}

export async function load<T = any>(key: string, fallback?: T): Promise<T | undefined> {
  try {
    const raw = await AsyncStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (e) {
    console.error('Storage load error', e);
    return fallback;
  }
}

export async function remove(key: string) {
  try {
    await AsyncStorage.removeItem(PREFIX + key);
  } catch (e) {
    console.error('Storage remove error', e);
  }
}
