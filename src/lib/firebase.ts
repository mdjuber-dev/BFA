import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, getDocFromServer, doc } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

// Test connection to Firestore
export async function testFirestoreConnection() {
  try {
    await getDocFromServer(doc(db, 'system', 'health'));
  } catch (error: any) {
    if (error.message?.includes('offline')) {
      console.error('Firestore is offline. Check your configuration.');
    }
  }
}

export default app;
