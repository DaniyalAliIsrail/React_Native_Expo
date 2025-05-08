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
import { Octicons } from "@expo/vector-icons";
import { TextInput } from "react-native";
import { useRouter } from "expo-router";
import Loading from "../components/Loading";
import { useAuth } from "../context/authContext";

export default function SignIn() {
  const router = useRouter();
  const emailRef = useRef("");
  const passwordRef = useRef("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  //useRef k help say input value ko lay rahay hay but useState k help say bhy input value lay sakty hay
  //useState say page rerender hota hay bar bar or useRef say aysa nhy hota but ap dno use kr sakty ho
  const handlelogin = async () => {
    if (!emailRef.current || !passwordRef.current) {
      Alert.alert("Sign In", "Please fill all the field");
    }
    setLoading(true);
    const response = await login(emailRef.current, passwordRef.current);
    setLoading(false);
    if (!response.success) {
      Alert.alert("SignIn", response.message);
    }
  };

  return (
    <View className="flex-1">
      <View
        style={{ paddingTop: hp(10), paddingHorizontal: wp(4) }}
        className="flex-1"
      >
        <Image
          style={{ height: hp(27), alignSelf: "center" }}
          resizeMode="contain"
          source={require("../assets/images/loginimg.jpg")}
        />

        <View className="gap-7">
          <Text
            className="tracking-wider text-center font-bold text-neutral-800"
            style={{ fontSize: hp(4) }}
          >
            Sign In
          </Text>

          <View className="gap-5">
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
              <Text
                style={{ fontSize: hp(1.8) }}
                className="font-semibold text-neutral-400 text-right"
              >
                Forgot Password?
              </Text>
            </View>
            {/* submit Button */}
            {loading ? (
              <Loading size={hp(6)} />
            ) : (
              <TouchableOpacity
                style={{
                  height: hp(6.5),
                  backgroundColor: "#328ad5",
                  borderRadius: 10,
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={handlelogin}
              >
                <Text
                  style={{ fontSize: hp(2.4) }}
                  className="text-neutral-100 font-semibold tracking-wider"
                >
                  Sign In
                </Text>
              </TouchableOpacity>
            )}

            <View className="flex-row items-center justify-center">
              <Text
                style={{ fontSize: hp(1.8) }}
                className="text-neutral-400 font-semibold pr-1"
              >
                Don't have an account?
              </Text>
              <Pressable onPress={() => router.push("/signUp")}>
                <Text
                  style={{ fontSize: hp(1.8) }}
                  className="font-bold text-sky-700"
                >
                  Sign Up
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
