import React , {useState} from 'react'
import { View, Text, StyleSheet, Platform, Dimensions} from 'react-native';


const{width , height} =Dimensions.get('window')
const styles =StyleSheet.create({
        container: {
          flex:1,
        },
        button: {
          backgroundColor: 'white',
          marginTop: 50,
          height: 50,
          width: 50,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 10,
        },
        SaveABite: {
          fontSize: 80,
          color: 'blue',
        },
        text: {
          color: 'black',

           
        },
        prompt: {
          marginTop: 50,
          fontSize: 40,
          fontWeight: "bold",
        },
        title:{
          fontSize:80,
          fontWeight: "bold",
          marginTop:20
        },
        input:{
          height: 20,
          borderWidth: 1,
          width:150,
          backgroundColor:'white',
          borderRadius:20
        },
        header:{
          fontSize:30,
          fontWeight:'condensedBold',
        },
        background: {
          width: width,
          height: height,
          alignItems: 'center',
          justifyContent: 'center',
          padding:10,
          flex:1
          
        },
        backbutton:{
          fontSize: 20,
          direction:'ltr'
        },
        body:{
          flex:85,
          height:height,
          justifyContent: 'center',
          alignItems:'center', 
          borderRadius:50,
          backgroundColor:'white',
          width:width,
          fontSize:30,
          top:8
        },
        InputContainer:{
            flexDirection: 'row',
            justifyContent:'center',
            alignItems:'center'
        },
        SaveABitecontainer:
        {
            alignItems:'center',
            flex:15,
            justifyContent:'flex-end',
            

        },
          button: {
            backgroundColor: 'white',
            marginTop: 50,
            height: 50,
            width: 150,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 20,
          },
          body2:{
            flex:85,
            alignItems:'center',
            marginTop:0
          },
          button2:{
          backgroundColor: '#AC04FF',
          marginTop: 100,
          height: 38,
          width: 260,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
          padding: -20
          }
})
export default styles