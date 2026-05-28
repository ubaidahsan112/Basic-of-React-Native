/* eslint-disable react-native/no-inline-styles */


import { View, FlatList, Text } from 'react-native'  
import React from 'react'
import style from '../../style/style'; 
 const data = [
        {
            id:1,
            name:"Zahid",
            title:"Programmer",
        
        },
        {
            id:2,
            name:"Sajjad",
            title:"DATABASE",
        
        },
        {
            id:3,
            name:"Talha",
            title:"Depressed Python",
        
        },
        {
            id:4,
            name:"Shakeel",
            title:"OOP",
        
        },
        {
            id:5,
            name:"Saif",
            title:"Requirement Engineer",
        
        },
    ];


const FlatListScreen = () => {
   
    const renderData= ({item}) => (
            <View>
                <Text style={{textAlign:'center', fontSize:30}}>{item.id}</Text>
                <Text style={style.text} >{item.name}</Text>
                <Text style={style.text} >{item.title}</Text>
                <Text style={{textAlign:'center', fontSize:30}}>{item.id}</Text>
                <Text style={style.text} >{item.name}</Text>
                <Text style={style.text} >{item.title}</Text>
                <Text style={{textAlign:'center', fontSize:30}}>{item.id}</Text>
                <Text style={style.text} >{item.name}</Text>
                <Text style={style.text} >{item.title}</Text>
            </View>
    );
  return (
    <View>
        <Text style={{textAlign:'center', fontSize:50}}>STAFF DATA</Text>
      <FlatList 
        
        data={data}
        renderItem={renderData} //jo function uper bnaya he wohi call krna he is mein
        keyExtractor={(item) => item.id} //primary key
      />
    </View>
  )
}

export default FlatListScreen