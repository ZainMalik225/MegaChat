import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyC6GKYv9arq_3VrcoL_FWCoNl3RexF9dto",
  authDomain: "megacha-85571.firebaseapp.com",
  projectId: "megacha-85571",
  storageBucket: "megacha-85571.firebasestorage.app",
  messagingSenderId: "264922911419",
  appId: "1:264922911419:web:0733e389fe072dc8fb8f9e",
  measurementId: "G-VVSR8JK7QM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;