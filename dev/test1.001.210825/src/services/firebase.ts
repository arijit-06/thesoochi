import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyDI-lDwcAX1tCBx0spbVhl8MnkDpi_dWXg",
  authDomain: "todo-e4718.firebaseapp.com",
  projectId: "todo-e4718",
  storageBucket: "todo-e4718.appspot.com",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "363778257655",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:363778257655:web:b673f91535784f973e59f2"
};

const app = initializeApp(firebaseConfig);

// Use initializeFirestore instead of getFirestore for better connection handling
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true, // This fixes the WebChannel errors
});

export const auth = getAuth(app);

