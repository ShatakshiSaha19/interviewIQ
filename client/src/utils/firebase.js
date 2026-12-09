


import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-c20c2.firebaseapp.com",
  projectId: "interviewiq-c20c2",
  storageBucket: "interviewiq-c20c2.firebasestorage.app",
  messagingSenderId: "372504695356",
  appId: "1:372504695356:web:826d482d1ac789ffdde939"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
export { auth, provider };