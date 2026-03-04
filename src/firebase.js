// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// TODO: Replace with your project's customized Firebase configuration
// You can find these values in your Firebase Console > Project Settings > General
const firebaseConfig = {
    apiKey: "AIzaSyC2Q3ffhZijH0yO2Iv99EciL4tAV-5GYu8",
    authDomain: "zinat-janseva.firebaseapp.com",
    projectId: "zinat-janseva",
    storageBucket: "zinat-janseva.firebasestorage.app",
    messagingSenderId: "473934817110",
    appId: "1:473934817110:web:a5e123ee4f4db52ecc58f7",
    measurementId: "G-YDZLPQ4WVY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);

export default app;
