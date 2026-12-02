import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyBKbrv0RIKtKi7EcWsvsyHg2KR8b7NlBxU",
    authDomain: "react-entrega-final-a1eba.firebaseapp.com",
    projectId: "react-entrega-final-a1eba",
    storageBucket: "react-entrega-final-a1eba.firebasestorage.app",
    messagingSenderId: "79478167344",
    appId: "1:79478167344:web:a77967ac6e1d9583bf9af5"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);