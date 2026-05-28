 
import { View, Text } from 'react-native'
import React from 'react'

const Props = (recData) => {
  let NewData = recData.data; 
  let count = 20;
  return (
    <View>
        console.log(name);
      <Text>The new Received Data is:, {NewData}</Text>
    </View>
  )
}

export default Props