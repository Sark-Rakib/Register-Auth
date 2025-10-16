// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC0qyXMBAaSxqmG4lEV85AZahL1vKuzr8w",
  authDomain: "register-auth-ff1cf.firebaseapp.com",
  projectId: "register-auth-ff1cf",
  storageBucket: "register-auth-ff1cf.firebasestorage.app",
  messagingSenderId: "254786780305",
  appId: "1:254786780305:web:62e5483b634c4c3598d330",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
