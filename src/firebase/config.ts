
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDI3CnD_dvSF5ipXIY7DLULBL0Bg9LhybA",
  authDomain: "studio-38447815-49016.firebaseapp.com",
  projectId: "studio-38447815-49016",
  storageBucket: "studio-38447815-49016.firebasestorage.app",
  messagingSenderId: "459106727448",
  appId: "1:459106727448:web:e5fffec3c85e442eac356d"
};

// Initialize Firebase only once
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db, firebaseConfig };
