/* eslint-disable react-native/no-inline-styles */
import { Button, View, Text } from 'react-native'
import React, { useState } from 'react'
import Props from './Props'
const Basic = () => {
    let name = "Ubaid";
    const [Name , SetName]=useState("Ahmad");
  return (
    <View>
      <Text style={{fontSize:20 , padding:20}}>THIS IS CHANGING TEXT PRESS THE BUTTON PLEASE</Text>
      <Text style={{fontSize:20 , padding:20}}>{Name}</Text>
      <Button title="Press" onPress={()=>SetName(name)} />
      <Props data={Name}  />
    </View>
  )
};

export default Basic