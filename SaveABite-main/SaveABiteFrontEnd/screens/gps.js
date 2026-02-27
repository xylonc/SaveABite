import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Dimensions, Button } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRoute } from '@react-navigation/native';
import MapView, { Marker, Callout } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/trackerstyles';

const { width, height } = Dimensions.get('window');

function Gps({ navigation }) {
  const route = useRoute();
  const { text } = route.params;
  const [location, setLocation] = useState(null);
  const [biztitle, setBiztitle] = useState("");


  // Fetch and load map data
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    })();
  }, []);

  if (location === null) {
    return <View style={styles.container}><Text>Loading...</Text></View>;
  }

  const markers = [
    {
      id: 1,
      title: 'Wee Soon Lai',
      description: 'This is Wee Soon Lai',
      coordinate: {
        latitude: 1.28,
        longitude: 103.85,
      },
      navigateTo: ('bizfoodmenu', {biztitle}),
    },
    {
      id: 2,
      title: 'Tang Mai Thai Kitchen',
      description: 'This is Tang Mai Thai Kitchen',
      coordinate: {
        latitude: 1.29,
        longitude: 103.858528,
      }, 
      navigateTo: ('bizfoodmenu', {biztitle}),
    },
    {
      id: 3,
      title: 'Bangkok Street Zookata',
      description: 'This is Bangkok Street Zookata',
      coordinate: {
        latitude: 1.29,
        longitude: 103.85,
      }, 
      navigateTo: ('bizfoodmenu', {biztitle}),
    },
    {
      id: 4,
      title: 'Chin Tai Fong',
      description: 'This is Chin Tai Fong',
      coordinate: {
        latitude: 1.283,
        longitude: 103.853,
      }, 
      navigateTo: ('bizfoodmenu', {biztitle}),
    },
    {
      id: 5,
      title: 'MBS',
      description: 'This is MBS',
      coordinate: {
        latitude: 1.2838,
        longitude: 103.8591,
        navigateTo: ('bizfoodmenu', {biztitle}),
      }, 
    }
    
  ]

  const handlePress = (marker) => {
    setBiztitle(marker.title);
    navigation.navigate('bizfoodmenu', { biztitle: marker.title });
  }

  return (
    <View >
    <LinearGradient colors={['#AD00FF', '#5577BB'] } style={styles.background}>
      <Text style={styles.header}>Locations Near You</Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker
          coordinate={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          }}
          title="You are here"
        />
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={marker.coordinate}
            title={marker.title}
            description={marker.description}
          >
            <Callout>
              <View>
                <Text>{marker.title}</Text>
                <Button title="Go to Page" onPress={() => handlePress(marker)} />
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
      <TouchableOpacity opacity={0} style={styles.backbutton1} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={30} color="#000" />
      </TouchableOpacity>
    </LinearGradient>
  </View>
  );
};




export default Gps;
