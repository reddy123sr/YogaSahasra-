
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDl8U2nVmQBMMgVnEGY3u3Mp5e99hyyljI",
  authDomain: "yogashara.firebaseapp.com",
  projectId: "yogashara",
  storageBucket: "yogashara.firebasestorage.app",
  messagingSenderId: "956334718282",
  appId: "1:956334718282:web:9270684a27518897f995b3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);