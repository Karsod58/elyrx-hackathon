// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB2beh-_7J-sY_ja4Nbgwj1_iUzeOWvF0w",
  authDomain: "poised-defender-465910-j6.firebaseapp.com",
  projectId: "poised-defender-465910-j6",
  storageBucket: "poised-defender-465910-j6.firebasestorage.app",
  messagingSenderId: "241624432888",
  appId: "1:241624432888:web:4f23ef69d3b9b51afbfb0d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export {app}