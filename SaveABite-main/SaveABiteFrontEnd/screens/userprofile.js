import React, {useState} from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, TextInput , Alert, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/styles'

const { width, height } = Dimensions.get('window');
function Userprofile({ navigation }) {
  const[Notification , setNotification] = useState(false);
  const handleNotification =() =>{
    if(!Notification){
      Alert.alert("Notifcation turned on , press again to turn off")
      setNotification(Notification, true)
      }
      else{
      Alert.alert("Notifcation turned off , press again to turn on")
      setNotification(Notification, false)
      }
  } 
  return(
  <View style={styles.container}>
    <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background}>
      <View style={styles.SaveABitecontainer}>
            <Text style={styles.title}>Profile</Text>
      </View>
    
      <View style={styles.body}>
        <View style={{alignItems:'center', rowGap:10}}>
            <View style={{flex:1, justifyContent:'center'}}>
            <TextInput style={{ height: 200,marginLeft: 0,borderWidth: 1,padding: 15,width:200,backgroundColor:'aliceblue'}}placeholder='Insert profile picture here '/>
            </View>
            <View style={{flex:1 ,alignItems:'center'}}>
                <TouchableOpacity style={styles.button2} onPress={()=>navigation.navigate('userupdate')}>
                      <Text style={{color: "white"}}>Edit Personal Details</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button2} onPress={handleNotification}>
                      <Text style={{color: "white"}}>Notifications</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{fontSize: 20,direction:'ltr' , padding:50, opacity: 0}} onPress={() => navigation.goBack()}>
                <Ionicons name="chevron-back" size={30} color="#000" />
                </TouchableOpacity>
            </View>
        </View>
      </View>
      </LinearGradient>
  </View>
  )
}
export default Userprofile;