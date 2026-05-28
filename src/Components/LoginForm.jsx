/* eslint-disable no-dupe-keys */
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import React, { useState } from 'react';
// import FlatListScreen from './FlatListScreen'

const LoginForm = () => {
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');

  const handleLoginData = () => {
    // <FlatListScreen />
    setemail('');
    setpassword('');
    console.log(email);
    console.log(password);
    
    
  };

  return (
    
      <View style={styles.bgcontainer}>
        <Text style={styles.heading}>OCTALOOP TECHNOLOGIES</Text>
        <TextInput
          style={styles.textinput}
          placeholder="Email"
          onChangeText={setemail}
          keyboardType="email-address"
          value={email}
          autoCapitalize="none"
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.textinput}
          value={password}
          placeholder="Password"
          secureTextEntry
          onChangeText={setpassword}
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.button} onPress={handleLoginData}>
          <Text style={styles.buttontext}>Login</Text>
        </TouchableOpacity>
      </View>
  );
};
const styles = StyleSheet.create({
  bgcontainer: {
    justifyContent:"center",
    backgroundColor: '#6300eebd',
    padding: 40,
    marginVertical:20,
    gap:10,
    marginHorizontal: 20,
    borderRadius: 25,
  },
  heading: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 30,
  },
  textinput: {
    textAlign:"left",
    backgroundColor: 'White',
    borderRadius: 10,
    backgroundColor: 'white',
  },
  button: {
    padding: 5,
    backgroundColor: 'lightgreen',
    borderRadius:10
  },
  buttontext:{
    textAlign:"center",
    fontWeight:"bold",
    padding:5,
    color:"white",
  },
});
export default LoginForm;
