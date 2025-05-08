import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD2ic1K830qSC4_D0Gvt75keGey9VSfGSY",
  authDomain: "rnexpo-galleryapp-sirbilal.firebaseapp.com",
  projectId: "rnexpo-galleryapp-sirbilal",
  storageBucket: "rnexpo-galleryapp-sirbilal.firebasestorage.app",
  messagingSenderId: "107715788242",
  appId: "1:107715788242:web:932501daa796487af09c0b"
};


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };