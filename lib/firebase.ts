import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCsy6OhMDMISbbyguIm1mGrojtHkuKSqIg",
  authDomain: "zoli-d2583.firebaseapp.com",
  projectId: "zoli-d2583",
  storageBucket: "zoli-d2583.firebasestorage.app",
  messagingSenderId: "411874335649",
  appId: "1:411874335649:web:dddd7c6581eb884c5ac9e0",
  measurementId: "G-L2JHKKG263"
};

const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const db = getFirestore(app);
export const auth = getAuth(app)