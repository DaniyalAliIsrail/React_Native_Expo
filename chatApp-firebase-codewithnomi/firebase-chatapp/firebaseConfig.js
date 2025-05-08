// // Import the functions you need from the SDKs you need
// import { initializeApp} from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries
// import {getAuth, getReactNativePersistence} from 'firebase/auth'
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {collection, getFirestore} from 'firebase/firestore'
// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyAtF3xzS8XVjFpvtgHZ1f96GMVVKwZDefU",
//   authDomain: "fir-chatapp-79e0b.firebaseapp.com",
//   projectId: "fir-chatapp-79e0b",
//   storageBucket: "fir-chatapp-79e0b.firebasestorage.app",
//   messagingSenderId: "458638875302",
//   appId: "1:458638875302:web:4ace85966a7fc0711fb267"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig); //initilize firebase with my app 
// // export const auth = initializeApp(app,{
// //    persistence: getReactNativePersistence(AsyncStorage)
// // })
// export const auth = getAuth(app)
// // Firebase Auth ko AsyncStorage use karne ke liye kaha jaaye — taake user ka session local storage mein save ho.
// auth.setPersistence(getReactNativePersistence(AsyncStorage))

// export const db = getFirestore(app) // Firestore database ka reference milta hai.Ab tum database ke andar se data read/write kar sakte ho.

// // userRef: Firebase ke user collection ka reference — jahan tum users ka data save karoge.
// // roomRef: Firebase ke rooms collection ka reference — jahan chat rooms ka data save hoga.
// export const userRef = collection(db,"user")
// export const roomRef = collection(db,"rooms")
// firebaseConfig.ts

import { initializeApp } from "firebase/app";
import { getAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  initializeFirestore,
  collection,
} from "firebase/firestore";

// ✅ Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAtF3xzS8XVjFpvtgHZ1f96GMVVKwZDefU",
  authDomain: "fir-chatapp-79e0b.firebaseapp.com",
  projectId: "fir-chatapp-79e0b",
  storageBucket: "fir-chatapp-79e0b.firebasestorage.app",
  messagingSenderId: "458638875302",
  appId: "1:458638875302:web:4ace85966a7fc0711fb267"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Firebase Auth with AsyncStorage
export const auth = getAuth(app);
auth.setPersistence(getReactNativePersistence(AsyncStorage));

// ✅ Firestore Fix for Expo (useLongPolling only)
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
  useFetchStreams: false,
});

// ✅ Collection References
export const userRef = collection(db, "users");
export const roomRef = collection(db, "rooms");
