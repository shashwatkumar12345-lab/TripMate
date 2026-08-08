import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDesqFUqfme6GmzYTYpmSQznxZAINsDjsk",
  authDomain: "tripmate123.firebaseapp.com",
  projectId: "tripmate123",
  storageBucket: "tripmate123.firebasestorage.app",
  messagingSenderId: "1041061744667",
  appId: "1:1041061744667:web:81d5c352555664f67728be",
  measurementId: "G-4WDCDF6J4B"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();

export default app;
