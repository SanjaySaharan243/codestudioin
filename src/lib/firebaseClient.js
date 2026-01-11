// Firebase client initialization (JS on purpose to keep TS compiler stable)
import { initializeApp } from "firebase/app";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDS5YKJqzSKIoIeWX7nRg2RAJKUgesiRUk",
  authDomain: "codestudio-a9124.firebaseapp.com",
  projectId: "codestudio-a9124",
  storageBucket: "codestudio-a9124.firebasestorage.app",
  messagingSenderId: "447264139064",
  appId: "1:447264139064:web:e1a8ebf9dbad2e3ee403cd",
  measurementId: "G-Y1M096K8H0",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
};
