import { View, Text , Platform } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import HomeHeader from '../../components/HomeHeader'
import {widthPercentageToDP as wp , heightPercentageToDP as Dp} from 'react-native-responsive-screen'
export default function _layout() {
  const ios = Platform.OS === 'ios';
  return (

    <Stack>
      <Stack.Screen name="home"
       options={{
        header: ()=> <HomeHeader/>
      }}  />
    </Stack>
 
  )
}