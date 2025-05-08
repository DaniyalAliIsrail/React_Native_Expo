import { useRouter } from "expo-router";
import React from "react";
import { Image, TouchableOpacity, View, Text, StyleSheet } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default function ChatItem({ noBorder, router, item }) {
  // console.log("item==>", item.profileUrl);
  const openChatRoom =()=>{
    router.push({pathname:"/chatRoom",params:item})
  }
  return (
    <TouchableOpacity
    onPress={openChatRoom}
    style={[
      styles.itemContainer,
      !noBorder && { borderBottomWidth: 1, borderBottomColor: "#E5E5E9" }
    ]}
    >
      <Image
        source={require("../assets/images/vecteezy_icon-of-a-young.jpg")}
        style={{
          height: hp(6),
          width: wp(12),
        }}
        className="rounded-full"
      />
      <View className="flex-1 gap-1 ">
        <View className="flex-row justify-between items-center">
          <Text
            style={{ fontSize: hp(1.8) }}
            className="text-neutral-800 font-semibold"
          >
           {item.username}
          </Text>
          <Text className="text-gray-500 font-medium">Time</Text>
        </View>
        <Text className="text-gray-500 font-medium">Last message</Text>
      </View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: wp(4),
    paddingBottom: hp(1.2),
    gap: wp(1.8),
    marginBottom: hp(4),
    
  },
});
