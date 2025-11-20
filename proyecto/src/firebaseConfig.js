import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC-AvVTU1WsLZeW8HQPM8HMr10gA5WQR8U",
  authDomain: "pokeapi-b4303.firebaseapp.com",
  projectId: "pokeapi-b4303",
  storageBucket: "pokeapi-b4303.firebasestorage.app",
  messagingSenderId: "1028666803554",
  appId: "1:1028666803554:web:5a783636230215193e183b",
  
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const db = getFirestore(app); // ✅ ¡Esto es necesario!
export { auth, db };