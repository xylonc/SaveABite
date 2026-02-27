import React, {useState} from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, TextInput, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');
function Userupdate({ navigation }) {
  const[Name , setName] = useState('');
  const[Email , setEmail] = useState('');
  const[Phonenumber , setPhonenumber] = useState('');
  const[Password , setPassword] = useState('');
  const[Confirmationpw , setConfirmationpw] = useState('');
  const[Notifications , setNotifications]=useState(false)
  return (
   <View>
    <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background}>
      <View style={{justifyContent: 'flex-start' , alignItems:'center' , backgroundColor:'transparent'}}>
          <Text style={styles.title}>Edit Profile</Text>
      </View>
      <View style={styles.container}>
        <Text style={styles.header}>Full Name (Required*)</Text>
        <TextInput
        style={styles.input}
        value={Name}
        onChangeText={setName}
        />
        <Text style={styles.header}>Email (Required*)</Text>
        <TextInput
        style={styles.input}
        value={Email}
        onChangeText={setEmail}
        />
        <Text style={styles.header}>Phone Number (Required*)</Text>
        <TextInput
        style={styles.input}
        value={Phonenumber}
        onChangeText={setPhonenumber}
        />
        <Text style={styles.header}>Password (Required*)</Text>
        <TextInput
        style={styles.input}
        value={Password}
        onChangeText={setPassword}
        />
        <Text style={styles.header}>Confirm Password (Required*)</Text>
        <TextInput
        style={styles.input}
        value={Confirmationpw}
        onChangeText={setConfirmationpw}
        />
        <TouchableOpacity style={styles.button} onPress={()=>navigation.navigate('userprofile')}>
          <Text style={styles.text}>Confirm</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={30} color="#000" />
      </TouchableOpacity>
      
    </LinearGradient>  
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    fontSize: 80,
    //flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    borderRadius: 30,
    width: 400,
    height: 750,
    marginTop: 10,


  },
  button: {
    backgroundColor: 'black',
    marginTop: 0,
    height: 50,
    width: 100,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  SaveABite: {
    fontSize: 80,
    color: 'blue',
  },
  text: {
    color: 'white',
  },
  prompt: {
    marginTop: 50,
    fontSize: 40,
    fontWeight: "bold",
  },
  title:{
    fontSize:40,
    fontWeight: "bold",
    justifyContent: 'flex-start',
    marginTop: 70,
  },
  input:{
    height: 10,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    width:100,
    flexDirection:'row',
  },
  header:{
    fontsize:45,
    fontWeight:'condensedBold',
  },
  background: {
    flex: 0,
    width: width,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backbutton:{
    fontSize: 20,
  },
  inputcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 5,
  },
}
);
export default Userupdate;