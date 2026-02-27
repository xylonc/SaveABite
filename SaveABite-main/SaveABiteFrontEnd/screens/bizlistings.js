import * as React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');
function Bizlistings({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background}>
        <Text>bizlistings</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('bizfoodmenu')}>
          <Text style={styles.text}>Menu Item</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('bizdescription')}>
          <Text style={styles.text}>Company Details</Text>
        </TouchableOpacity>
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
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: 'red',
    marginTop: 50,
    height: 100,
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
  background: {
    flex: 0,
    width: width,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backbutton:{
    fontSize: 20,
  }
});

export default Bizlistings;