// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCHM3uT22nYvoZKY-Gq8ur8pFBqz1ih7XI",
  authDomain: "warung-sembako-gamantha.firebaseapp.com",
  projectId: "warung-sembako-gamantha",
  storageBucket: "warung-sembako-gamantha.firebasestorage.app",
  messagingSenderId: "873934865527",
  appId: "1:873934865527:web:acf9260dfac0356ba6b272",
  measurementId: "G-BGFT2TH6C8"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
export const auth = getAuth(app);