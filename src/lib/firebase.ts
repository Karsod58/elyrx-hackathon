// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDxIm3Umn_Cp7fgMgcR92PXLLrGBOSjxlQ",
  authDomain: "laxmibot-7e252.firebaseapp.com",
  databaseURL: "https://laxmibot-7e252-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "laxmibot-7e252",
  storageBucket: "laxmibot-7e252.firebasestorage.app",
  messagingSenderId: "177544929781",
  appId: "1:177544929781:web:99b953d08bf5efb86740bc",
  measurementId: "G-D3N709SJS6"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export {app}