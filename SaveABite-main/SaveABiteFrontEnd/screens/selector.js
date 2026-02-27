import * as React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Button, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/trackerstyles'

const { width, height } = Dimensions.get('window');

function Selector({navigation}) {
  return (
    <View styles={styles.container}>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background}>
      <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={30} color="#000" />
      </TouchableOpacity>
      <View style={styles.absolute}>
      <View style={styles.main}>
        
        <Text style={styles.SaveABite}>SaveABite</Text>
            <TouchableOpacity style={styles.selectorbutton} onPress={() => navigation.navigate('trackeroveriew')}>
              <Text style={styles.text}>FoodTracker</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.selectorbutton} onPress={() => navigation.navigate('gpsprompt')}> 
              <Text style={styles.text}>FoodFinder</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('userprofile')}>
              <Text style={styles.usertext}>User Profile</Text>
            </TouchableOpacity>

            <Button  color="red" title="Logout" onPress={() => navigation.navigate('start')} />

            
            
      </View>
      </View>
          </LinearGradient>
    </View>
  );
}



export default Selector;