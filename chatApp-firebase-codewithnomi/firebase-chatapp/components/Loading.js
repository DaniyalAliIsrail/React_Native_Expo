import React from "react";
import { View } from "react-native";
import { ActivityIndicator } from "react-native";

export default function Loading({ size=40 , color="#7c73e6" }) {
  return (
    <View
      style={{
        height: size,
        aspectRatio: 1,
        width:100,
        alignItems: "center",
        justifyContent:"center",
        alignItems:"center"
      }}
    >
      {/* <Text className="color-gray-50 text-xl"> loading....</Text> */}
      <ActivityIndicator  size="large" color={color} />
    </View>
  );
}
