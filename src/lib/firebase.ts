// Firebase client initialization with Firestore and Storage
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
  deleteDoc,
  collection, 
  query, 
  where, 
  orderBy, 
  limit,
  getDocs,
  addDoc,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  writeBatch
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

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
export const storage = getStorage(app);

// Auth exports
export {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
};

// Firestore exports
export {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  addDoc,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  writeBatch
};

// Storage exports
export {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject
};
