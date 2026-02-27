import * as React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/styles';

const { width, height } = Dimensions.get('window');

function Bizadmin({ navigation }) {
  return (
    <View style={{ flex: 1 }}>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles2.background} end={{ x: 0.5, y: 0.2 }}>
        <TouchableOpacity style={styles2.backbutton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={30} color="white" />
        </TouchableOpacity>
        <View style={styles2.title}>
          <Text style={styles2.tracker}>Admin</Text>
        </View>
        <View style={styles2.container}>
          <TextInput
            style={styles2.profilePicInput}
            placeholder='Insert profile picture here'
          />
          <View style={styles2.buttonsContainer}>
            <TouchableOpacity style={styles2.button} onPress={() => navigation.navigate('bizadd')}>
              <Text style={styles2.text}>Add a product</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles2.button} onPress={() => navigation.navigate('bizupdate')}>
              <Text style={styles2.text}>Update Information</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

export default Bizadmin;

const styles2 = StyleSheet.create({
  container: {
    top: 130,
    position: 'absolute',
    height: '87.5%',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: 'white',
    width: '100%',
    fontSize: 80,
    flex: 1,
    justifyContent: 'center',
  },
  buttonsContainer: {
    marginTop: 100,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  button: {
    backgroundColor: 'rgb(0, 255, 26)',
    margin: 10,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    width: '50%',
  },
  profilePicInput: {
    height: 200,
    
    borderWidth: 1,
    padding: 0,
    width: 200,
    backgroundColor: 'aliceblue',
    textAlign: 'center'
  },
  text: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
  },
  background: {
    width: width,
    height: '100%',
  },
  backbutton: {
    marginTop: 20,
    fontSize: 20,
    opacity: 0,
  },
  title: {
    marginTop: 0,
    alignSelf: 'center',
    alignContent: 'center',
    justifyContent: 'center'
  },
  tracker: {
    fontSize: 50,
    color: 'white',
    alignSelf: 'center',
  },
});
