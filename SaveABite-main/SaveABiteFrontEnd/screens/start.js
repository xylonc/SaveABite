import * as React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Button, Dimensions, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/styles'

const { width, height } = Dimensions.get('window');
function Start({navigation}) {
  return (
    <View style={styles.container}>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={{flex:1}}>
          <View style={{marginTop: 50, justifyContent: 'flex-start' , alignItems:'center' , backgroundColor:'transparent'}}>
              <Text style={{fontSize: 80,color: 'white', textShadowColor: 'rgba(0, 0, 0, 0.75)',
          textShadowOffset: { width: -0.1, height: 0 },
          textShadowRadius: 10 }}>SaveABite</Text>
          </View>
      <View style={styles.body2}>
          <View style={{alignItems:'center',justifyContent:'center',flex:2,}}>  
            <Text style={{fontSize:50 , fontWeight:'condensedBold' , color:'white',  textShadowColor: 'rgba(0, 0, 0, 0.75)',
          textShadowOffset: { width: -0.1, height: 0 },
          textShadowRadius: 10 }}>Signing in as</Text>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('userlogin')}>
              <Text style={{fontSize:30 , color:'black'}}>User</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('bizlogin')}> 
              <Text style={{fontSize:30 , color:'black'}}>Business</Text>
            </TouchableOpacity>
            <StatusBar style="auto" />
          </View>
      </View>
       </LinearGradient>
    </View>
      
  );
}
export default Start;