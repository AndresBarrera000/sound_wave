// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBCkudSldm3u6rlpg2r9Ba4PjEzNpSlYuA",
  authDomain: "loginrol-74ea8.firebaseapp.com",
  projectId: "loginrol-74ea8",
  storageBucket: "loginrol-74ea8.firebasestorage.app",
  messagingSenderId: "773768231636",
  appId: "1:773768231636:web:bb8deed1ec0d30cb13d941",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
