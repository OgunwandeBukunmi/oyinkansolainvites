// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAjnI5v-zoAlxd6tpk-xzIpZt4614lPOgE",
    authDomain: "oyinkan-birthday-invite.firebaseapp.com",
    projectId: "oyinkan-birthday-invite",
    storageBucket: "oyinkan-birthday-invite.firebasestorage.app",
    messagingSenderId: "848927038835",
    appId: "1:848927038835:web:f655f9e041d9e6b607f906",
    measurementId: "G-YJYY7NT442"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app)