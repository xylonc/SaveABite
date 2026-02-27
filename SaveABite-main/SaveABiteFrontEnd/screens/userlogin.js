import React, {useState} from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, TextInput, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/styles'

const { width, height } = Dimensions.get('window');
function Userlogin({ navigation }) {
  const[Username , setUsername] = useState('');
  const[Password , setPassword] = useState('');
  
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles2.background}>
        <TouchableOpacity style={styles2.backbutton} onPress={() => navigation.navigate('start')}>
          <Ionicons name="chevron-back" size={30} color="white" />
        </TouchableOpacity>
        <View style={styles2.title}>
              <Text style={styles2.tracker}>SaveABite</Text>
        </View>
          <View style={styles2.container}>
            <View style={{flex:1 , justifyContent:'flex-end'}}>
              <Text style={{fontSize:32 , color:'white' , marginTop: 120, textAlign: 'center', textShadowColor: 'rgba(0, 0, 0, 0.75)',
          textShadowOffset: { width: -0.1, height: 0 },
          textShadowRadius: 10 }}>Sign into your user account</Text>
                <View style={styles.InputContainer}>  
                  <TextInput
                    style={styles2.input}
                    placeholder='Username'
                    value={Username}
                    onChangeText={setUsername}
                    />
                </View>
                <View style={styles.InputContainer}>
                  <TextInput
                    style={styles2.input}
                    placeholder='Password'
                    value={Password}
                    onChangeText={setPassword}
                    textContentType='password'
                    />
                </View>
          
                <View style={{alignSelf:'center'}}>
                    <TouchableOpacity style={styles2.login} onPress={() => navigation.navigate('selector')}>
                    <Text style={styles2.text}>Login</Text>
                    </TouchableOpacity>
                </View>
              </View>

            <View style={{flex:1}}>  
              <View style={{bottom:-90 , alignItems:'center'}}>
                <Text style={{fontSize:22, color:'white',  textShadowColor: 'rgba(0, 0, 0, 0.75)',
          textShadowOffset: { width: -0.1, height: 0 },
          textShadowRadius: 10 }}>Don't have an account?</Text>
                <TouchableOpacity style={styles2.button} onPress={() => navigation.navigate('userregis')}>
                      <Text style={styles2.text}>Register</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
      </LinearGradient>
    </View>
  );
}
export default Userlogin;

const styles2 = StyleSheet.create({
  container: {
    top: 130,
    position:'absolute',
    height:'87.5%',
    alignItems:'center', 
    borderRadius:20,

    width:'100%',
    fontSize:80,
    flex: 1,
    
  },
  input: {
    textAlign:'left',
    marginTop: 20,
    backgroundColor: 'rgb(210, 210, 210)',
    padding: 10,
    width: 255,
    borderRadius: 8,
    flexDirection:'row',
    fontSize: 20,
  },
  backbutton:{
    marginTop: 20,
    fontSize: 20,
    color: 'white',
    opacity: 0,
  },
  background: {
    width: width,
    height: '100%',
  },
  title: {
    marginTop: 0,
    alignSelf: 'center',
    alignContent: 'center',
    justifyContent:'center'
  },

  tracker: {
    fontSize: 80,
    color: 'white',
    alignSelf: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -0.1, height: 0 },
    textShadowRadius: 10 
  },

  button: {
    backgroundColor: 'white',
    marginTop: 15, 
    height: 40,   
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    width: 100,

  },

  login: {
    backgroundColor: 'white',
    marginTop: 15, 
    height: 40,   
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    width: 100,
  },
  text: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
  },
})