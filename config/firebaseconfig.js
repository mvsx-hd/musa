// Import the functions you need from the SDKs you need
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAB880YvLkbH138yYDzJo4CpusoOujLmRs",
  authDomain: "debugged-889a5.firebaseapp.com",
  projectId: "debugged-889a5",
  storageBucket: "debugged-889a5.firebasestorage.app",
  messagingSenderId: "586855592805",
  appId: "1:586855592805:web:4249eda483c0d1f394278c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db =getFirestore(app);
export { db };