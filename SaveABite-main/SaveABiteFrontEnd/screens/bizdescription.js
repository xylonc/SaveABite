import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRoute } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const Item = ({ title }) => (
  <View style={styles.item}>
    <TouchableOpacity style={styles.button}>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  </View>
);

const handleinfo = (biztitle) => {
  if (biztitle === 'Wee Soon Lai') {
    return (
      <View>
        <Text style={styles.heading}>About:</Text>
        <Text style={styles.words}>We sell Yong Tau Foo, our mala is quite famous.</Text>
        <Text style={styles.heading}>Operating hours</Text>
        <Text style={styles.words}>Mon-Fri: 6.30am-10.30pm</Text>
        <Text style={styles.heading}>Contact:</Text>
        <Text style={styles.words}>+65 1234 5678</Text>
        <Text style={styles.heading}>Address:</Text>
        <Text style={styles.words}>53 Jurong Street, #01-02, Singapore 123456</Text>
      </View>
    );
  } else if (biztitle === 'Tang Mai Thai Kitchen') {
    return (
      <View>
        <Text style={styles.heading}>About:</Text>
        <Text style={styles.words}>Thai restaurant selling all things Thai.</Text>
        <Text style={styles.heading}>Operating hours</Text>
        <Text style={styles.words}>Mon-Fri: 6.30am-10.30pm</Text> 
        <Text style={styles.heading}>Contact:</Text>
        <Text style={styles.words}>+65 87654321</Text>
        <Text style={styles.heading}>Address:</Text>
        <Text style={styles.words}>54 Jurong Street, #01-03, Singapore 654321</Text>
      </View>
    );
  } else if (biztitle === 'Bangkok Street Zookata') {
    return (
      <View>
        <Text style={styles.heading}>About:</Text>
        <Text style={styles.words}>We are a Thai barbeque steamboat restaurant specialising in Bangkok street food.</Text>
        <Text style={styles.heading}>Operating hours</Text>
        <Text style={styles.words}>Mon-Fri: 6.30am-10.30pm</Text>
        <Text style={styles.heading}>Contact:</Text>
        <Text style={styles.words}>+65 23456789</Text>
        <Text style={styles.heading}>Address:</Text>
        <Text style={styles.words}>55 Jurong Street, #01-04, Singapore 135791</Text>
      </View>
    );
  } else if (biztitle === 'Chin Tai Fong') {
    return (
      <View>
        <Text style={styles.heading}>About:</Text>
        <Text style={styles.words}>We are a Chinese restaurant specialized in Chinese food. Chin Tai Fong!</Text>
        <Text style={styles.heading}>Operating hours</Text>
        <Text style={styles.words}>Mon-Fri: 6.30am-10.30pm</Text>
        <Text style={styles.heading}>Contact:</Text>
        <Text style={styles.words}>+65 09876543</Text>
        <Text style={styles.heading}>Address:</Text>
        <Text style={styles.words}>56 Jurong Street, #01-04, Singapore 136791</Text>
      </View>
    );
  } else {
    return null;
  }
};
function Bizdescription({ navigation }) {
  const route = useRoute();
  const { biztitle } = route.params;
  const renderItem = ({ item }) => (
    <Item title={item.title} />
  );
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background}>
        <View>
          <Text style={styles.header}>{biztitle}</Text>
        </View>
        <View style={styles.body}>
          <Text>{handleinfo(biztitle)}</Text>
        </View>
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
    marginTop: 10,
    height: 100,
    width: 400,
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
  },
  header: {
    fontSize: 40,
    fontWeight: "bold",
    color: 'white',
    textAlign: 'center',
  },
  body: {
    width: '90%',
    height: '80%',
    backgroundColor: 'white',
    borderRadius: 30,
  },
  heading: {
    fontSize: 40,
    fontWeight: "bold",
    ailignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    marginBottom: 20,
    marginLeft: 10,
  },
  words: {
    fontSize: 20,
    marginLeft: 10,
  },

});

export default Bizdescription;