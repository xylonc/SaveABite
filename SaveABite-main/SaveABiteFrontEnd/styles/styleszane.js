

import React , {useState} from 'react'
import { View, Text, StyleSheet, Platform, Dimensions} from 'react-native';

const{width , height} =Dimensions.get('window')
const styles =StyleSheet.create({
        container: {
          flex:1,
          height: '100%'
        },
        button: {
          backgroundColor: 'red',
          marginTop: 50,
          height: 80,
          width: 80,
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
        title:{
          fontSize:80,
          fontWeight: "bold",
          justifyContent: 'flex-start'
        },
        input:{
          height: 10,
          margin: 12,
          borderWidth: 1,
          padding: 10,
          width:100,
          flexDirection:'row',
        },
        header:{
          fontSize:30,
          fontWeight:'bold',
        },
        background: {
          width: width,
          height: '18%',
          alignItems: 'center',
          justifyContent: 'center',
          padding:10
          
        },
        backbutton:{
          fontSize: 20,
        },
        body:{
          top :130,
          position:'absolute',
          height:'87.5%',
          justifyContent: 'center',
          alignItems:'center', 
          borderRadius:50,
          backgroundColor:'white',
          width:'100%',
          fontSize:80
        },
        InputContainer:{
            flexDirection: 'row',
            alignItems:'center',
        }
})
export default styles