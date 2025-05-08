import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebaseConfig";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(undefined);

  useEffect(() => {
    // onAuthStateChanged Firebase Authentication ka ek function hai jo real-time user ki login, registraion ya logout ka status change detect karta hai automtic.
    const unsub = onAuthStateChanged(auth, (user) => {
      console.log("onAuthstatchange_function_user==>", user);
      if (user) {
        setIsAuthenticated(true);
        setUser(user);
        updateUserData(user?.uid);
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    });
    return unsub;
  }, []);

  const updateUserData = async (userId) => {
    const docRef = doc(db, "users", userId);
    const docSnap = await getDoc(docRef);
    console.log("docsnap==>", docSnap);
    if (docSnap.exists()) {
      let data = docSnap.data();
      setUser({
        ...user,
        username: data.username,
        profileUrl: data.profileUrl,
        uid: userId,
      });
    }
  };

  const login = async (email, password) => {
    try {
      const response = await signInWithEmailAndPassword(auth, email, password);
      console.log("response.user==>", response.user);
      return { success: true, message: "LogIn successfully" };
    } catch (error) {
      let message = error.message;
      if (message.includes("(auth/invalid-email)")) message = "Invalid email";
      if (message.includes("(auth/invalid-login-credentials)"))
        message = "Invalid email or password";
      return { success: false, message };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      return { success: true, message: "Logout successfully" };
    } catch (error) {
      return { success: false, message: error.message, error: error };
    }
  };

  const register = async (email, password, username, profileUrl) => {
    try {
      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log("response.user==>", response.user);

      await setDoc(doc(db, "users", response.user.uid), {
        username,
        profileUrl,
        userId: response.user.uid,
      });

      return { success: true, data: response?.user };
    } catch (error) {
      console.log(error);
      let messsage = error.message;
      if (messsage.includes("(auth/invalid-email)")) messsage = "Invalid email";
      return { success: false, messsage };
    }
  };

  const all = { user, isAuthenticated, login, logout, register };
  return <AuthContext.Provider value={all}>{children}</AuthContext.Provider>;
};
//custom hook taky bar bar hamy useContext(AuthCOntect) na lkhna ho..
export const useAuth = () => {
  const value = useContext(AuthContext);
  // console.log("useAuthHook value==>", value);
  if (!value) {
    throw new Error("useAuth must be wrapped inside AuthContextProvider");
  }

  return value;
};
