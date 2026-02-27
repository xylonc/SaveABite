import { StyleSheet, Text, View, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Swipeable from 'react-native-gesture-handler/Swipeable';


const { width, height } = Dimensions.get('window');
const Trackeroverview = ({ navigation }) => {
  const [groceries, setGroceries] = useState([]);

  const fetchGroceries = async () => {
    try {
      const response = await fetch("https://meet-enormously-swift.ngrok-free.app/api/grocery/");
      const json = await response.json();
      setGroceries(json);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteGroceries = async (item) => {
    try {
      const response = await fetch(`https://meet-enormously-swift.ngrok-free.app/api/grocery/${item.id}/`,{
        method: 'DELETE',
      });
      const json = await response.json();
      setGroceries(json);
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchGroceries();
    }, [])
  );

  const renderRightActions = (item) => (
    <TouchableOpacity style={styles.swipeButton} onPress={() => {deleteGroceries(item); fetchGroceries();}}>
      <Text style={styles.buttontext}>Delete</Text>
    </TouchableOpacity>
  );

  return (
    <View>
      <LinearGradient colors={['#AD00FF', '#5577BB']} style={styles.background} end={{x: 0.5, y: 0.2}}>
        <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={30} color="#000" />
        </TouchableOpacity>
        <View style={styles.title}>
          <Text style={styles.tracker}>Groceries</Text>
        </View>
        <View style={styles.container}>
          <View style={styles.list}>
            <FlatList
                data={groceries}
                renderItem={({ item }) => (
                  <Swipeable renderRightActions={() => renderRightActions(item)}>
                    <View style={ [item.is_expired ? styles.expired : styles.notexpired]}>
                      <View style={styles.text}>
                        <Text style= {styles.listText}> Category: {item.category}  </Text>
                      </View>
                      <View style={styles.textR}>
                        <Text style= {styles.expiredText}> {[item.is_expired ? 'Expired': `Expires in ${item.differenceDays} days`]} </Text>
                      </View>
                      <View style={styles.text}>
                        <Text style= {styles.listText}> Item: {item.item} </Text>
                      </View>
                      
                    </View>
                  </Swipeable>
                )}
                keyExtractor={item => item.id}
              />
          </View>
            
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('trackereditor')}>
              <Text style={styles.buttontext}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>
        
      </LinearGradient>
    </View>
  );
};

export default Trackeroverview;

const styles = StyleSheet.create({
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
    
  },
  expired: {
    display: 'flex',
    backgroundColor: 'tomato',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 20,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    // Shadow for Android
    elevation: 3,
  },

  notexpired: {
    display: 'flex',
    backgroundColor: 'green',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 20,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    // Shadow for Android
    elevation: 3,
  },
  
  text: {
    color: 'black',
    width: '50%',
  
  },
  textR: {
    color: 'black',
    width: '50%',
    alignItems: 'flex-end',
  },
  
  listText:{
    color: 'black',
    fontWeight: 'bold',
  },

  expiredText:{
    color: 'black',
    fontWeight: 'bold',
    fontSize: 18,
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
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    margin:10,
  },
  button: {
    backgroundColor: 'rgb(172, 4, 255)',
    margin: 10, 
    height: 50,   
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    flexGrow: 1,
    alignSelf: 'flex-end'
  },
  buttontext: {
    fontSize: 25,
    color: 'white',
  },
  
  prompt: {
    marginTop: 50,
    fontSize: 40,
    fontWeight: "bold",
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
 
  list:{
    height: '70%',
    alignItems: 'flex-end',
  },
  swipeButton: {
    backgroundColor: 'red',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    flexGrow: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 10,
    textAlign: 'center',
    justifyContent:'center'
  },
});
