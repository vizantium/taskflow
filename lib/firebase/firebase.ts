import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCzrdIO2U-5Dp43lDowl9D04YiOv5il5G8",
    authDomain: "taskflow-9b324.firebaseapp.com",
    projectId: "taskflow-9b324",
    storageBucket: "taskflow-9b324.firebasestorage.app",
    messagingSenderId: "1085687199338",
    appId: "1:1085687199338:web:949246c201bf0c50f97c13"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);