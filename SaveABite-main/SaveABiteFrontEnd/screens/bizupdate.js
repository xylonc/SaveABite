import React , {useState} from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button , TextInput, Dimensions} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/styles';
import DropdownComponent from '../components/Dropdown';

const { width, height } = Dimensions.get('window');
function Bizupdate({ navigation }) {
  const[CompanyDescription , setCompanyDescription] =useState('')

  return (
    <View>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles2.background} end={{x: 0.5, y: 0.2}}>
        <TouchableOpacity style={styles2.backbutton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={30} color="white" />
        </TouchableOpacity>
        <View style={styles2.title}>
          <Text style={styles2.tracker}>Update Info</Text>
        </View>
        <View style={styles2.container}>
          <TextInput style={styles2.profilePicInput} placeholder='insert image here'/>
          
          <View style={{alignItems:'center', marginTop: 20}}>
              <Text style={styles2.text}>What are your working hours?</Text>
              <TextInput style={styles2.input} placeholder=''/>
          </View>
          <View style={{alignItems:'center', width: '70%', marginTop: 20}}>
              <Text style={styles2.text}>What best describes your business category?</Text>
              <DropdownComponent></DropdownComponent>
          </View>
          
          <View style={{justifyContent:'flex-end'}}>
              <View style ={{alignItems:'center', marginTop: 20}}>
                  <Text style={styles2.text}>Company Description</Text>
                  <TextInput
                  style={styles2.input}
                  placeholder=''
                  value={CompanyDescription}
                  onChangeText={setCompanyDescription}
                  />
              </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}


export default Bizupdate;

const styles2 = StyleSheet.create({
  container: {
    top: 130,
    position:'absolute',
    height:'87.5%',
    alignItems:'center', 
    borderRadius:20,
    backgroundColor:'white',
    width:'100%',
    fontSize:80,
    flex: 1,
    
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
  SaveABite: {
    fontSize: 80,
    color: 'blue',
  },
  text: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center'
  },
  prompt: {

    marginTop: 30,
    fontSize: 35,
    fontWeight: "bold",
    textAlign: 'center',
    padding: 20,
  },
  input: {
    textAlign:'center',
    marginTop: 20,
    backgroundColor: 'rgb(210, 210, 210)',
    padding: 10,
    width: 255,
    borderRadius: 8,
    flexDirection:'row',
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
  title: {
    marginTop: 0,
    alignSelf: 'center',
    alignContent: 'center',
    justifyContent:'center',
    textAlign: 'center',
  },

  tracker: {
    fontSize: 50,
    color: 'white',
    alignSelf: 'center',
    textAlign: 'center',
  },
  timePicker: {
    backgroundColor: 'white',
    width: 320,
    height: 320,
    alignSelf:'center',
  },
  profilePicInput: {
    height: 150,
    marginTop: 50,
    borderWidth: 1,
    padding: 0,
    width: 200,
    backgroundColor: 'aliceblue',
    textAlign: 'center'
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
});
