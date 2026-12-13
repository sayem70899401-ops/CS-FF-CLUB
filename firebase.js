import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDlnY1e_8uQYJUduqW_VyaUkIlNfHMTwh8",
  authDomain: "cs-ff-club.firebaseapp.com",
  projectId: "cs-ff-club",
  storageBucket: "cs-ff-club.firebasestorage.app",
  messagingSenderId: "673344678098",
  appId: "1:673344678098:web:241bcb49ce2d25422f650b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
