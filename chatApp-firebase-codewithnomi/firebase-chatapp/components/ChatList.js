import { View, Text } from 'react-native'
import React from 'react'
import ChatItem from './ChatItem'
import { useRouter } from 'expo-router'
import { FlatList } from 'react-native';

export default function ChatList({users}) {
  const router = useRouter();
  return (
    <View>
      <FlatList
      data={users}
      keyExtractor={()=> Math.random()}
      renderItem={({item,index})=> <ChatItem item={item} index={index} router={router} noBorder={index+1 == users.length} />}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingTop:20}}
      />
    </View>
  )
}
