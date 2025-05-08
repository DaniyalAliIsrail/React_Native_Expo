// import { View, Text, TouchableOpacity } from "react-native";
// import React, { useEffect } from "react";
// import { useAuth } from "../../context/authContext";
// import { useState } from "react";
// import ChatList from "../../components/ChatList";
// import { ActivityIndicator } from "react-native";
// import { userRef } from "../../firebaseConfig";
// import { getDocs, query, where } from "firebase/firestore";

// export default function Home() {
//   const { user } = useAuth();
//   const [users, setUser] = useState([]);
//   useEffect(() => {
//     if (user?.uid) {
//       getUsers();
//     }
//   }, []);
//   const getUsers = async () => {
//     const q = query(userRef, where("uid", "!=", user?.uid));
//     const querySnapshot = await getDocs(q);
//     let data = [];
//     querySnapshot.forEach((doc) => {
//       data.push(doc.data());
//     });
//     console.log("got user data==>", data);
//     setUser(data);
//   };

//   console.log("user data==>", user);
//   return (
//     <View className="flex-1 bg-white">
//       {users.length > 0 ? (
//         <ChatList users={users} />
//       ) : (
//         <ActivityIndicator size="large" />
//       )}
//     </View>
//   );
// }
import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/authContext";
import ChatList from "../../components/ChatList";
import { ActivityIndicator } from "react-native";
import { userRef } from "../../firebaseConfig";
import { getDocs, query, where } from "firebase/firestore";

export default function Home() {
  const { user } = useAuth();
  const [users, setUser] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
// console.log("auth user  ",user.uid);
  useEffect(() => {
    if (user.uid) {
      getUsers();
    }
  }, []);

  const getUsers = async () => {
    setLoading(true);
    try {
      // user.uid may current user hoga hamra current user ka uid hoga
      const q = query(userRef, where("userId", "!=", user.uid));
      console.log("q===>", q);
      const querySnapshot = await getDocs(q);
      let data = [];
      querySnapshot.forEach((doc) => {
        data.push(doc.data());
      });
      console.log("got user data==>", data);
      setUser(data);
    } catch (err) {
      console.error("Error fetching users: ", err);
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white">
      {loading ? (
        <ActivityIndicator size="large" />
      ) : error ? (
        <Text>{error}</Text>
      ) : users.length > 0 ? (
        <ChatList users={users} />
      ) : (
        <Text>No users found</Text>
      )}
    </View>
  );
}
