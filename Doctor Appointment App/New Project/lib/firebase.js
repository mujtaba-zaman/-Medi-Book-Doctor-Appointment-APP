import { initializeApp, getApps, getApp } from 'firebase/app';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import Constants from 'expo-constants';

export function isFirebaseConfigured() {
  const extra = Constants.expoConfig?.extra ?? {};
  const cfg = extra.firebase;
  return !!(cfg && typeof cfg.apiKey === 'string' && cfg.apiKey.trim().length > 0);
}

function readConfig() {
  const extra = Constants.expoConfig?.extra ?? {};
  const cfg = extra.firebase;
  if (!cfg || typeof cfg.apiKey !== 'string' || !cfg.apiKey.trim()) {
    return null;
  }
  return {
    apiKey: cfg.apiKey.trim(),
    authDomain: String(cfg.authDomain || '').trim(),
    projectId: String(cfg.projectId || '').trim(),
    storageBucket: String(cfg.storageBucket || '').trim(),
    messagingSenderId: String(cfg.messagingSenderId || '').trim(),
    appId: String(cfg.appId || '').trim(),
    measurementId: cfg.measurementId ? String(cfg.measurementId).trim() : undefined,
  };
}

let cached = null;

/** Returns { app, auth, db } or null if expo.extra.firebase is not set. */
export function getFirebase() {
  if (cached) return cached;
  const config = readConfig();
  if (!config) return null;
  const app = getApps().length === 0 ? initializeApp(config) : getApp();
  let auth;
  try {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch (error) {
    auth = getAuth(app);
  }
  cached = { app, auth, db: getFirestore(app) };
  return cached;
}
