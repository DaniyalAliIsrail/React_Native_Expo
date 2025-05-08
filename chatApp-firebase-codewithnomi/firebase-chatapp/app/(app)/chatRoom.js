import { View, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import ChatRoomHeader from "../../components/ChatRoomHeader";
import MessageList from "../../components/MessageList";
import { TextInput } from "react-native";
import { Feather } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default function chatRoom() {
  const item = useLocalSearchParams();
  const router = useRouter();
  console.log("chat room page==>", item);
  return (
    <View className="flex-1 bg-white">
      <StatusBar style="dark" />
      <ChatRoomHeader user={item} router={router} />
      <View className="h-3 border-b border-neutral-300"></View>
      {/* Message Ui */}
      <View className="flex-1 justify-between bg-neutral-100 ">
        <View className="flex-1">
          <MessageList />
        </View>
        <View>
          <View className="flex-row  justify-between items-center bg-white p-2 border rounded-full border-neutral-300 m-5 ">
            <TextInput placeholder="Type message..." className="flex-1 mr-2"/>
            <TouchableOpacity style={{ backgroundColor: "#E8E8E8", padding: 6, borderRadius:50 }}>
              <Feather name="send" size={hp(2.7)} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
