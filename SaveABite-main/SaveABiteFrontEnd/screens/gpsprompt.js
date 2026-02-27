import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/trackerstyles';

const { width, height } = Dimensions.get('window');

function Gpsprompt({ navigation }) {
  const [text, setText] = useState('');
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch data from the API with query parameters (data comes back as a list of businesses)
  const fetchData = async (query) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://fine-tightly-grackle.ngrok-free.app/api/food/${query}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const json = await response.json();
      setData(json);
      console.log(json);
      return json;
    } catch (error) {
      setError(error.toString());
    } finally {
      setIsLoading(false);
    }
    return null;
  };

  // As long as data is not empty, we can navigate
  const compareToNavigate = async (input) => {
    
    const results = await fetchData(input);
    if (results) {
      navigation.navigate('gps', { text, sellers: results.id });
    } else {
      setText('');
    } 
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background}>
        <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={30} color="#000" />
        </TouchableOpacity>
        <View style={styles.circle}></View>
        <View style={styles.absolute}>
          <View style={styles.main}>
            <Text style={styles.prompt}>What are we craving today?</Text>
            <View style={styles.inputcontainer}>
              <TextInput
                style={styles.input}
                placeholder="Search"
                value={text}
                onChangeText={setText}
              />
              <TouchableOpacity style={styles.searchbutton} onPress={async () => compareToNavigate(text)}>
                <Ionicons name="search" size={30} color="#000" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </LinearGradient>
      {isLoading && (
        <View style={styles.loadingContainer}>
          <Text>Loading...</Text>
        </View>
      )}
      {error && (
        <View style={styles.errorContainer}>
          <Text>Error: {error}</Text>
        </View>
      )}
    </View>
  );
}

export default Gpsprompt;