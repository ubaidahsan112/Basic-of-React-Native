import { View, Text } from 'react-native'
import React from 'react'
import styler from './styling'
const ContactData = ({id,name,title}) => {
  return (
    <View style={styler.container}>
      <Text>{id}</Text>
      <Text>{name}</Text>
      <Text>{title}</Text>
    </View>
  )
}

export default ContactData