
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAIS9CcjV2kNXlUDqcL_UXIK-lUf6764hY",
  authDomain: "sakuraku-60be5.firebaseapp.com",
  projectId: "sakuraku-60be5",
  storageBucket: "sakuraku-60be5.firebasestorage.app",
  messagingSenderId: "800995227717",
  appId: "1:800995227717:web:8101e3431986152d1d4b2c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export default app;
export { db, auth };
