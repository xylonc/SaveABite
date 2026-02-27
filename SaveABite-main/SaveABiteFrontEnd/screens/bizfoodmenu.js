import * as React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Dimensions, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRoute } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const weeDATA = [
  { id: '1', title: 'Crabsticks', finalprice: '$0.50', description: 'per 250g pack', expiry: 'Urgent clearance' },
];
const TangDATA = [
  { id: '1', title: 'Fried Pork Belly', finalprice: '$4', description: 'UP $10', expiry: 'Consumed in 1h' },
  { id: '2', title: 'Tiger Prawns', finalprice: '$10', description: 'per kg', expiry: 'Urgent clearance' },
  { id: '3', title: 'In House Green Curry', finalprice: '$3', description: 'per 300g pack', expiry: 'Consumed in 3h' },
  { id: '4', title: 'Kang Kong', finalprice: '$0.60', description: 'per 300g pack', expiry: 'Expires in 5 days' }
]

function Bizfoodmenu({ navigation }) {

  // transfer state from gps.js selection
  const route = useRoute();
  const { biztitle } = route.params;

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.listitem} onLongPress={() => {Alert.alert("Interested Expressed!")}}>
      <View style={styles.righttext}><Text style={styles.title}>{item.title}</Text></View>
      <View style={styles.lefttext}>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.finalprice}>{item.finalprice}</Text>
      <Text style={styles.expiry}>{item.expiry}</Text>
      </View>
  </TouchableOpacity>
  );

  const renderflatlist = (biztitle) => {
    if (biztitle == 'Wee Soon Lai') {
      return (
        <FlatList
          data={weeDATA}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          style={styles.flatlist}
        />
      );
    } else if (biztitle == 'Tang Mai Thai Kitchen') {
      return (
        <FlatList
          data={TangDATA}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          style={styles.flatlist}
          
        />
      );
    }
    return null; // Handle cases where biztitle does not match
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background}>
        <Text style={styles.header}>{biztitle}</Text>
        <View>{renderflatlist(biztitle)}</View>
        <TouchableOpacity style={styles.button} onPress = {() => navigation.navigate('bizdescription', {biztitle: biztitle})}>
          <Text style={styles.text} >Company Details</Text>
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
    backgroundColor: '#AC04FF',
    marginTop: -100,
    height: 38,
    width: 260,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    padding: -20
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
    opacity: 0,
    fontSize: 20,
  },
  listitem: {
    backgroundColor: '#B0FE72',
    marginTop: 10,
    height: 90,
    width: 361,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    flexDirection: 'row',
  },
  title: {
    fontSize: 20,
    textAlign: 'left',
    fontWeight: 'bold',
  },
  lefttext: {
    justifyContent: 'left',
    marginRight: 130,
    fontSize: 50,
  },
  righttext: {
    justifyContent: 'right',
    marginLeft: 130,
    fontSize: 50,
    alignItems: 'right',
  },
  description: {
    fontSize: 15,
    textAlign: 'right',
  },
  finalprice: {
    fontSize: 30,
    textAlign: 'right',
    fontWeight: 'bold',
  },
  expiry: {
    fontSize: 15,
    textAlign: 'right',
  },
  flatlist: {
    marginTop: 150,
  },
  header: {
    fontSize: 40,
    fontWeight: "bold",
    color: 'white',
    marginTop: 100,
    marginBottom: -100,
  }

});

export default Bizfoodmenu;