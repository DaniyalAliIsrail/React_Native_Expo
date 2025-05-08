import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { Entypo, Ionicons } from "@expo/vector-icons";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "react-native-responsive-screen";
import { Image } from "react-native";
export default function ChatRoomHeader({ user, router }) {
  return (
    // left side mya logo or name aye ga
    // Right side m phone or call logo
    <Stack.Screen
      options={{
        title: "",
        headerShadowVisible: false,
        headerLeft: () => (
          <View className="flex-row items-center gap-3">
            <TouchableOpacity onPress={() => router.back()}>
              <Entypo name="chevron-left" size={hp(4)} color={"#737373"} />
            </TouchableOpacity>
            <View className="flex-row items-center gap-2">
              <Image
                source={require("../assets/images/vecteezy_icon-of-a-young.jpg")}
                style={{
                  height: hp(5),
                  width: wp(10),
                }}
                className="rounded-full"
              />
              <Text style={{fontSize:hp(2.5)}} className="font-medium text-neutral-700">{user.username}</Text>
            </View>
          </View>
        ),
        headerRight: () => (
          <View className="flex-row items-center gap-6">
            <TouchableOpacity>
              <Ionicons name="call" size={hp(2.9)} color={"#737373"} />
            </TouchableOpacity>
            <TouchableOpacity>
            <Ionicons name="videocam" size={hp(2.9)} color={"#737373"} />
            </TouchableOpacity>
          </View>
        ),
      }}
    />
  );
}
