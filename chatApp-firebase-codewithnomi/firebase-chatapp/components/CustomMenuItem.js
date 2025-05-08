import { View, Text } from "react-native";
import React from "react";
import { MenuOption } from "react-native-popup-menu";

import { heightPercentageToDP as hp , widthPercentageToDP as wp } from "react-native-responsive-screen"
export const MenuItem = ({
  text,
  action,
  value,
  icon
}) => {
 
  return (
    <MenuOption onSelect={() => action(value)}>
      <View className="flex-row justify-between items-center px-4 py-2">
        <Text style={{ fontSize:hp(2.3) }} className="font-semibold text-neutral-500">{text}</Text>
       {icon}
      </View>
    </MenuOption>
  );
};
