
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Pressable,
  Alert,
} from "react-native";
import React, { useRef, useState } from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Octicons, Feather } from "@expo/vector-icons";
import { TextInput } from "react-native";
import { useRouter } from "expo-router";
import Loading from "../components/Loading";
import CustomeKeyboardView from "../components/CustomeKeyboardView";
import { useAuth } from "../context/authContext";

export default function SignUp() {
  const router = useRouter();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const usernameRef = useRef("");
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const profileRef = useRef("");

  const handleRegister = async () => {
    if (
      !emailRef.current ||
      !passwordRef.current ||
      !usernameRef.current ||
      !profileRef.current
    ) {
      Alert.alert("Sign In", "Please fill all the fields");
      return;
    }

    try {
      setLoading(true);
      let response = await register(
        emailRef.current,
        passwordRef.current,
        usernameRef.current,
        profileRef.current
      );
      setLoading(false);
  
      console.log("res==>", response);
      if (!response.success) {
        Alert.alert("Sign Up", response?.message || "Registration failed");
      }
    } catch (error) {
    console.error("Error during registration:", error);
    setLoading(false)
    } finally {
      setLoading(false); // Ensure that loading is always set to false
    }
  };

  return (
    <CustomeKeyboardView>
      <View className="flex-1">
        <View
          style={{ paddingTop: hp(10), paddingHorizontal: wp(4) }}
          className="flex-1"
        >
          <Image
            style={{ height: hp(27), alignSelf: "center" }}
            resizeMode="contain"
            source={require("../assets/images/signup-blue.jpg")}
          />

          <View className="gap-7">
            <Text
              className="tracking-wider text-center font-bold text-neutral-800"
              style={{ fontSize: hp(4) }}
            >
              Sign Up
            </Text>

            <View className="gap-5">
              <View
                style={{ height: hp(7) }}
                className="flex-row items-center gap-4 px-4 bg-neutral-100 rounded-xl "
              >
                <Feather name="user" size={hp(2.7)} color="gray" />
                <TextInput
                  onChangeText={(value) => (usernameRef.current = value)}
                  style={{ fontSize: hp(2) }}
                  className="flex-1 font-semibold text-neutral-700"
                  placeholder="Username"
                />
              </View>

              <View
                style={{ height: hp(7) }}
                className="flex-row items-center gap-4 px-4 bg-neutral-100 rounded-xl "
              >
                <Octicons name="mail" size={hp(2.7)} color="gray" />
                <TextInput
                  onChangeText={(value) => (emailRef.current = value)}
                  style={{ fontSize: hp(2) }}
                  className="flex-1 font-semibold text-neutral-700"
                  placeholder="Email Address"
                />
              </View>

              <View className="gap-3">
                <View
                  style={{ height: hp(7) }}
                  className="flex-row items-center gap-4 px-4 bg-neutral-100 rounded-xl "
                >
                  <Octicons name="lock" size={hp(2.7)} color="gray" />
                  <TextInput
                    onChangeText={(value) => (passwordRef.current = value)}
                    style={{ fontSize: hp(2) }}
                    className="flex-1 font-semibold text-neutral-700"
                    placeholder="Password"
                    secureTextEntry
                  />
                </View>
              </View>

              <View
                style={{ height: hp(7) }}
                className="flex-row items-center gap-4 px-4 bg-neutral-100 rounded-xl "
              >
                <Feather name="image" size={hp(2.7)} color="gray" />
                <TextInput
                  onChangeText={(value) => (profileRef.current = value)}
                  style={{ fontSize: hp(2) }}
                  className="flex-1 font-semibold text-neutral-700"
                  placeholder="Profile url"
                />
              </View>

              {loading ? (
              
                
              <View style={{ flex: 1,alignSelf:"center" }}>
              <Loading />
            </View>
              ) : (
                <TouchableOpacity
                  style={{
                    height: hp(6.5),
                    backgroundColor: "#328ad5",
                    borderRadius: 10,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  onPress={handleRegister}
                >
                  <Text
                    style={{ fontSize: hp(1.4) }}
                    className="text-neutral-100 font-semibold tracking-wider"
                  >
                    Sign Up
                  </Text>
                </TouchableOpacity>
              )}

              <View className="flex-row items-center justify-center">
                <Text
                  style={{ fontSize: hp(1.8) }}
                  className="text-neutral-400 font-semibold pr-1"
                >
                  Already have an account? please
                </Text>
                <Pressable onPress={() => router.push("/signIn")}>
                  <Text
                    style={{ fontSize: hp(1.8) }}
                    className="font-bold text-sky-700"
                  >
                    Sign In
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </View>
    </CustomeKeyboardView>
  );
}
