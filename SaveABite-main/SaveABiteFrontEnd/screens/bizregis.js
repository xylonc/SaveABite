import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import styles from '../styles/styles'

const { width, height } = Dimensions.get('window');

function Bizregis({ navigation }) {
  const [CompanyName, setCompanyName] = useState('');
  const [Email, setEmail] = useState('');
  const [Phonenumber, setPhonenumber] = useState('');
  const [Password, setPassword] = useState('');
  const [Owner, setOwner] = useState('');
  const [Streetaddress, setStreetaddress] = useState('');
  const [Postalcode, setPostalcode] = useState('');
  const [CompanyDescription, setCompanyDescription] = useState('');
  const [Address, setAddress] = useState('');
  const [BusinessdataID, setBusinessdataID] = useState('');
  const [BusinessinfoInput, setBusinessinfoInput] = useState({
    id: '',
    business: '',
    food: '',
    address: '',
    email: '',
    phonenumber: '',
  });
  const [MapInfo, setMapInfo] = useState({
    id: '',
    business: '',
    longitude: '',
    latitude: '',
  });
  const [Business, setBusiness] = useState({
    name: '',
    password: '',
    food: '1',
  });

  useEffect(() => {
    if (Streetaddress && Postalcode) {
      const fullAddress = Streetaddress + " " + Postalcode;
      setAddress(fullAddress);
      fetchCoordinates(fullAddress);
    } else {
      setAddress("NIL");
    }
  }, [Streetaddress, Postalcode]);

  const handleBusinessInfoInput = (name, value) => {
    setBusinessinfoInput(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleMapInfoInput = (name, value) => {
    setMapInfo(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleBusiness = (name, value) => {
    setBusiness(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const getCoordinates = async (address) => {
    const apiKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY; 
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;
    try {
      const response = await axios.get(url);
      if (response.data.status === 'OK') {
        const location = response.data.results[0].geometry.location;
        return {
          latitude: location.lat,
          longitude: location.lng,
        };
      } else {
        throw new Error('Unable to find geocode address');
      }
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  const fetchCoordinates = async (address) => {
    const coordinates = await getCoordinates(address);
    if (coordinates) {
      setMapInfo(prevState => ({
        ...prevState,
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
      }));
      console.log({ latitude: coordinates.latitude, longitude: coordinates.longitude });
    }
  };

  const handlePress = async () => {
    try {
      const businessResponse = await fetch('https://seal-stunning-oddly.ngrok-free.app/api/business', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(Business),
      });
      if (businessResponse.ok) {
        const businessData = await businessResponse.json();
        setBusinessdataID(businessData.id);
        console.log('Business data ID:', businessData.id);
      } else {
        console.error("Business upload failed");
      }

      const businessInfoResponse = await fetch('https://seal-stunning-oddly.ngrok-free.app/api/businessinfo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(BusinessinfoInput),
      });
      if (businessInfoResponse.ok) {
        console.log('Business info upload succeeded');
      } else {
        console.error("Business info upload failed");
      }

      const mapResponse = await fetch('https://seal-stunning-oddly.ngrok-free.app/api/map', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(MapInfo),
      });
      if (mapResponse.ok) {
        console.log('Map info upload succeeded');
      } else {
        console.error("Map info upload failed");
      }

      navigation.navigate('bizlogin');
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  return (
    <View>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles2.background} end={{x: 0.5, y: 0.2}}>
      <TouchableOpacity style={styles2.backbutton} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={30} color="white" />
      </TouchableOpacity>
        <View style={{justifyContent: 'flex-start' , alignItems:'center' , backgroundColor:'transparent'}}>
          <View>
            <Text style={styles2.regis}>Register</Text>
          </View>
        </View>
        <View style={styles2.container}>
           
          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Company Name'
              onChangeText={value => handleBusiness('name', value)}
            />
          </View>
          
          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Password'
              secureTextEntry
              onChangeText={value => handleBusiness('password', value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Email'
              onChangeText={value => handleBusinessInfoInput('email', value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Phone Number'
              onChangeText={value => handleBusinessInfoInput('phonenumber', value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Owner'
              onChangeText={value => handleBusinessInfoInput('owner', value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
                style={styles2.input}
                placeholder='Address'
                onChangeText={value => setStreetaddress(value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Postal Code'
              onChangeText={value => setPostalcode(value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Description'
              value={CompanyDescription}
              onChangeText={setCompanyDescription}
            />
          </View>
      
          <TouchableOpacity style={styles2.confirm} onPress={handlePress}>
            <Text style={styles.text}>Register my Company</Text>
          </TouchableOpacity>
          
        </View>
      </LinearGradient>
    </View>
  );
}

const styles2 = StyleSheet.create({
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
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  inputGroup: {
    width: '50%', // Adjust the percentage as needed
    padding: 10,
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
    width: '100%',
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
    alignSelf: 'center',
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

export default Bizregis;

import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import styles from '../styles/styles'

const { width, height } = Dimensions.get('window');

function Bizregis({ navigation }) {
  const [CompanyName, setCompanyName] = useState('');
  const [Email, setEmail] = useState('');
  const [Phonenumber, setPhonenumber] = useState('');
  const [Password, setPassword] = useState('');
  const [Owner, setOwner] = useState('');
  const [Streetaddress, setStreetaddress] = useState('');
  const [Postalcode, setPostalcode] = useState('');
  const [CompanyDescription, setCompanyDescription] = useState('');
  const [Address, setAddress] = useState('');
  const [BusinessdataID, setBusinessdataID] = useState('');
  const [BusinessinfoInput, setBusinessinfoInput] = useState({
    id: '',
    business: '',
    food: '',
    address: '',
    email: '',
    phonenumber: '',
  });
  const [MapInfo, setMapInfo] = useState({
    id: '',
    business: '',
    longitude: '',
    latitude: '',
  });
  const [Business, setBusiness] = useState({
    name: '',
    password: '',
    food: '1',
  });

  useEffect(() => {
    if (Streetaddress && Postalcode) {
      const fullAddress = Streetaddress + " " + Postalcode;
      setAddress(fullAddress);
      fetchCoordinates(fullAddress);
    } else {
      setAddress("NIL");
    }
  }, [Streetaddress, Postalcode]);

  const handleBusinessInfoInput = (name, value) => {
    setBusinessinfoInput(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleMapInfoInput = (name, value) => {
    setMapInfo(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleBusiness = (name, value) => {
    setBusiness(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const getCoordinates = async (address) => {
    const apiKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY; 
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;
    try {
      const response = await axios.get(url);
      if (response.data.status === 'OK') {
        const location = response.data.results[0].geometry.location;
        return {
          latitude: location.lat,
          longitude: location.lng,
        };
      } else {
        throw new Error('Unable to find geocode address');
      }
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  const fetchCoordinates = async (address) => {
    const coordinates = await getCoordinates(address);
    if (coordinates) {
      setMapInfo(prevState => ({
        ...prevState,
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
      }));
      console.log({ latitude: coordinates.latitude, longitude: coordinates.longitude });
    }
  };

  const handlePress = async () => {
    try {
      const businessResponse = await fetch('https://seal-stunning-oddly.ngrok-free.app/api/business', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(Business),
      });
      if (businessResponse.ok) {
        const businessData = await businessResponse.json();
        setBusinessdataID(businessData.id);
        console.log('Business data ID:', businessData.id);
      } else {
        console.error("Business upload failed");
      }

      const businessInfoResponse = await fetch('https://seal-stunning-oddly.ngrok-free.app/api/businessinfo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(BusinessinfoInput),
      });
      if (businessInfoResponse.ok) {
        console.log('Business info upload succeeded');
      } else {
        console.error("Business info upload failed");
      }

      const mapResponse = await fetch('https://seal-stunning-oddly.ngrok-free.app/api/map', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(MapInfo),
      });
      if (mapResponse.ok) {
        console.log('Map info upload succeeded');
      } else {
        console.error("Map info upload failed");
      }

      navigation.navigate('bizlogin');
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  return (
    <View>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles2.background} end={{x: 0.5, y: 0.2}}>
      <TouchableOpacity style={styles2.backbutton} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={30} color="white" />
      </TouchableOpacity>
        <View style={{justifyContent: 'flex-start' , alignItems:'center' , backgroundColor:'transparent'}}>
          <View>
            <Text style={styles2.regis}>Register</Text>
          </View>
        </View>
        <View style={styles2.container}>
           
          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Company Name'
              onChangeText={value => handleBusiness('name', value)}
            />
          </View>
          
          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Password'
              secureTextEntry
              onChangeText={value => handleBusiness('password', value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Email'
              onChangeText={value => handleBusinessInfoInput('email', value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Phone Number'
              onChangeText={value => handleBusinessInfoInput('phonenumber', value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Owner'
              onChangeText={value => handleBusinessInfoInput('owner', value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
                style={styles2.input}
                placeholder='Address'
                onChangeText={value => setStreetaddress(value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Postal Code'
              onChangeText={value => setPostalcode(value)}
            />
          </View>

          <View style={styles2.inputGroup}>
            <TextInput
              style={styles2.input}
              placeholder='Description'
              value={CompanyDescription}
              onChangeText={setCompanyDescription}
            />
          </View>
      
          <TouchableOpacity style={styles2.confirm} onPress={handlePress}>
            <Text style={styles.text}>Register my Company</Text>
          </TouchableOpacity>
          
        </View>
      </LinearGradient>
    </View>
  );
}

const styles2 = StyleSheet.create({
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
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  inputGroup: {
    width: '50%', // Adjust the percentage as needed
    padding: 10,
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
    width: '100%',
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
    alignSelf: 'center',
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

export default Bizregis;
