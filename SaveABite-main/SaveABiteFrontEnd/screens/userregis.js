import React, {useState} from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, TextInput, Alert, Dimensions, KeyboardAvoidingView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');
function Userregis({ navigation }) {
  const[FullName , setFullName] =useState('')
  const[Email , setEmail] =useState('')
  const[Phonenumber , setPhonenumber] =useState('')
  const[Password , setPassword] =useState('')
  const[Confirmationpw , setConfirmationpw] =useState('')
  const[Information , setInformation] =useState('')

  const handleinformation =()=>{
      if(!Information){
        Alert.alert("You have subscribed to receive information form SaveABite")
        setInformation(Information, true)
        }
        else{
        Alert.alert("You have unsubscribed to receive information form SaveABite")
        setInformation(Information, false)
        }
  }
  return (
   <View>
    <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background} end={{x: 0.5, y: 0.2}}>
      <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={30} color="white" />
      </TouchableOpacity>
      <View style={{justifyContent: 'flex-start' , alignItems:'center' , backgroundColor:'transparent'}}>
        <View style={styles.title}>
          <Text style={styles.regis}>Register</Text>
        </View>
      </View>
      <View style={styles.container}>
        <Text>Full Name*</Text>
        <TextInput
          style={styles.input}
          placeholder=''
          value={FullName}
          onChangeText={setFullName}
          />
        <Text>Email*</Text>
        <TextInput
          style={styles.input}
          placeholder=''
          value={Email}
          onChangeText={setEmail}
          />
       <Text>Phone Number*</Text>
        <TextInput
          style={styles.input}
          placeholder=''
          value={Phonenumber}
          onChangeText={setPhonenumber}
          />
       <Text>Password*</Text>
        <TextInput
          style={styles.input}
          placeholder=''
          value={Password}
          onChangeText={setPassword}
          />
       <Text>Confirm Password*</Text>
        <TextInput
          style={styles.input}
          placeholder=''
          value={Confirmationpw}
          onChangeText={setConfirmationpw}
          />
        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.confirm} onPress={() => navigation.navigate('userlogin')}>
            <Text style={styles.text}>Confirm</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.back} onPress={() => navigation.navigate('userlogin')}>
            <Text style={styles.text}>Back</Text>
          </TouchableOpacity>
        </View>
        
        
      </View>
    </LinearGradient>
   </View>
  );
}

const styles = StyleSheet.create({
  container: {
    top: 130,
    position:'absolute',
    height:'87.5%',
    justifyContent: 'center',
    alignItems:'center', 
    borderRadius:20,
    backgroundColor:'white',
    width:'100%',
    fontSize:80,
    flex: 1,
    
  },
  button: {
    backgroundColor: 'black',
    marginTop: 50,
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
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
  },
  prompt: {
    marginTop: 50,
    fontSize: 40,
    fontWeight: "bold",
  },
  title: {
    marginTop: 0,
    alignSelf: 'center',
    alignContent: 'center',
    justifyContent:'center'
  },
  regis: {
    fontSize: 50,
    color: 'white',
    alignSelf: 'center',
  },
  input: {
    textAlign:'center',
    backgroundColor: 'rgb(238, 238, 238)',
    padding: 10,
    width: 255,
    borderRadius: 8,
    flexDirection:'row',
    marginTop: 5,
    marginBottom: 20, 
  },
  background: {
    width: width,
    height: '100%',
  },
  backbutton:{
    marginTop: 20,
    fontSize: 20,
    opacity: 0,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    margin: 10,
    width: 240,
  },
  confirm: {
    backgroundColor: 'rgb(0, 255, 26)',
    margin: 10, 
    height: 50,   
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    width: '50%',
    alignSelf: 'flex-end'
  },
  back: {
    backgroundColor: 'rgb(251, 0, 0)',
    margin: 10, 
    height: 50,   
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    width: '50%',
    alignSelf: 'flex-end'
  },
});

export default Userregis;