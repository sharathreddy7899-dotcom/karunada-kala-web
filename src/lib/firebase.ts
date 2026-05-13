import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getFirestore, collection, addDoc, query, where, getDocs, onSnapshot, serverTimestamp, doc, getDocFromServer } from 'firebase/firestore';

// In AI Studio, the config is injected into firebase-applet-config.json
let firebaseConfig;
try {
  // @ts-ignore
  import config from '@/firebase-applet-config.json';
  firebaseConfig = config;
} catch (e) {
  console.warn("Firebase config not found. Please complete the setup via the UI.");
}

const app = getApps().length === 0 && firebaseConfig ? initializeApp(firebaseConfig) : (getApps()[0] || null);

export const auth = app ? getAuth(app) : null;
export const db = app && firebaseConfig ? getFirestore(app, firebaseConfig.firestoreDatabaseId) : null;
export const googleProvider = new GoogleAuthProvider();

export async function signIn() {
  if (!auth) throw new Error("Auth not initialized");
  return signInWithPopup(auth, googleProvider);
}

// Error handling helper as per instructions
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid,
      email: auth?.currentUser?.email,
      emailVerified: auth?.currentUser?.emailVerified,
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection test
if (db) {
  const testConnection = async () => {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error("Please check your Firebase configuration.");
      }
    }
  };
  testConnection();
}
