import { View, FlatList } from 'react-native';
import React from 'react';
import {Person} from "./contactinfo";
import ContactData from './ContactData';


const ContactScreen = () => {

  const renderitem= ({item})=>(
      <ContactData name={item.name} title={item.title} id={item.id} />
  ) ;

  return (
    <View>
          <FlatList
          data={Person}
          renderItem={renderitem}
          // keyExtractor={({item})=> item.id}
          
          /> 
    </View>
  )
}

export default ContactScreen