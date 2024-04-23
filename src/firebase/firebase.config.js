// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAn8SsXCTd1PJa6uOyULcxFVmkdXTgdOyc",
  authDomain: "coffee-empor.firebaseapp.com",
  projectId: "coffee-empor",
  storageBucket: "coffee-empor.appspot.com",
  messagingSenderId: "476015172397",
  appId: "1:476015172397:web:6be9c3e34e19756a5991a4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app