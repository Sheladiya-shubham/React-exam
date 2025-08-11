import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCKA10SawhQuiu90yKCTMtn-JdSWClNvgg",
  authDomain: "blog-project-7696c.firebaseapp.com",
  projectId: "blog-project-7696c",
  storageBucket: "blog-project-7696c.firebasestorage.app",
  messagingSenderId: "817773015752",
  appId: "1:817773015752:web:e31e81d611951239c86bfd"
};      

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);