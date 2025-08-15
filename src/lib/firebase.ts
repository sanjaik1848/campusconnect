
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  "projectId": "campusconnect-kruz5",
  "appId": "1:505467202562:web:a246bb8c9d580512070b1b",
  "storageBucket": "campusconnect-kruz5.firebasestorage.app",
  "apiKey": "AIzaSyAYb6FJl3wuyCDTlcNgdyaGrXFiVQ2XWd4",
  "authDomain": "campusconnect-kruz5.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "505467202562"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
