import { Image } from "react-native";
import { View, Text, Platform } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useAuth } from "../context/authContext";
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from "react-native-popup-menu";
import {  Feather ,AntDesign } from "@expo/vector-icons";
import { MenuItem } from "./CustomMenuItem";


export default function HomeHeader() {
  const isAndroid = Platform.OS === "android";
  const { top } = useSafeAreaInsets();
  const { user, logout } = useAuth();
  // console.log("user data home heaser comp==>", user);
  const handleProfile = () => {
    console.log("profile clicked");
  };

  const handleLogout = async () => {
    await logout();
  };
  return (
    <View
      style={{ paddingTop: isAndroid ? top + 20 : top + 10 }}
      className=" flex-row justify-between items-center bg-blue-500 pb-6 px-6 rounded-b-3xl"
    >
      <View>
        <Text style={{ fontSize: hp(3) }} className="text-white font-medium">
          Chats
        </Text>
      </View>
      <View>
        <Menu>
          <MenuTrigger>
            <Image
              style={{ height: hp(4.3), aspectRatio: 1, borderRadius: 100 }}
              source={{
                uri:"https://i.ibb.co/4pDNDk1/avatar.png",
              }}
              resizeMode="cover"
            />
          </MenuTrigger>
          <MenuOptions
          customStyles={{
            optionsContainer:{
              borderRadius: 10,
              marginTop: 35,
              marginLeft:-18,
              backgroundColor: "#fff",
              shadowOpacity:0.2,
              shadowOffset: {width:1,height:10},
              width:160
            }
          }
          }>
            <MenuItem
              text="Profile"
              action={handleProfile}
              value={null}
              icon={<Feather name="user" size={hp(2.5)} color="#737373" />}
            />
           <Divider />
            <MenuItem
              text="logout"
              action={handleLogout}
              value={null}
              icon={<AntDesign name="logout" size={hp(2.5)} color="#737373" />}
            />
          </MenuOptions>
        </Menu>
      </View>
    </View>
  );
}

const Divider = ()=>{
  return <View className="p-[1px] bg-neutral-200 w-full" />;
}