import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, TextInput, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import RNDateTimePicker from '@react-native-community/datetimepicker';

const { width, height } = Dimensions.get('window');
function Bizadd({ navigation }) {

  const [input, setInput] = useState({
    user: '1',
    category: 'milk',
    item: 'milk',
    expiry: new Date('2024-06-14')
  });

  
  const handleChange = (name, value) => {
    setInput(prevState => ({
      ...prevState,
      [name]: value
    }));
  };
  
  return (
    <View>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background}  end={{x: 0.5, y: 0.2}}>
        <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={30} color="#000" />
        </TouchableOpacity>
        <View style={styles.title}>
          <Text style={styles.tracker}>Groceries</Text>
        </View>
        <View style={styles.container}>
          <Text style={styles.prompt}>What Product do you want to add?</Text>
          <TextInput style={styles.input}
            placeholder="Final Price"
            onChangeText={value => handleChange('category', value)}
          />
          <TextInput style={styles.input}
            placeholder="Product Name"
            onChangeText={value => handleChange('item', value)}
          />
          
          <TextInput style={styles.input}
            placeholder="Original Price"
            onChangeText={value => handleChange('item', value)}
          />

          <TextInput style={styles.input}
            placeholder="Product Per Unit Price "
            onChangeText={value => handleChange('item', value)}
          />
          <TextInput style={styles.input}
            placeholder="Product Description"
            onChangeText={value => handleChange('item', value)}
          />

          <View>
              <RNDateTimePicker style={styles.timePicker} mode="date" value={input.expiry} onDateChange={date => handleChange('expiry', date)}/>
          </View>
          
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.confirm} onPress={() => {navigation.navigate('bizadmin', {});
    
              }}>
              <Text style={styles.text}>Confirm</Text>

            </TouchableOpacity>
            <TouchableOpacity style={styles.back} onPress={() => navigation.navigate('bizadmin')}>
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
    justifyContent:'center'
  },

  tracker: {
    fontSize: 50,
    color: 'white',
    alignSelf: 'center',
  },
  timePicker: {
    backgroundColor: 'white',
    width: 320,
    height: 100,
    alignSelf:'center',
  },
});


export default Bizadd;