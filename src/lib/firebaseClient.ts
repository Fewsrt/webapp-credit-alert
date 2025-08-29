import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  query,
  where,
  getDocs,
} from 'firebase/firestore';
import { LineUser } from '@/types';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const getActiveLineUsers = async () => {
  try {
    const lineUsersRef = collection(db, 'line_users');
    const q = query(lineUsersRef, where('status', '==', 'active'));
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((doc) => ({
      userId: doc.id,
      ...doc.data(),
    })) as LineUser[];
  } catch (error) {
    console.error('Error fetching line users:', error);
    throw error;
  }
};
