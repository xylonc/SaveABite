import { View, Text, StyleSheet, Platform, Dimensions} from 'react-native';

const{width , height} =Dimensions.get('window')
const styles =StyleSheet.create({
        container: {
          height: height,
          width: width,
        },
        button: {
          backgroundColor: '#AC04FF',
          marginTop: 100,
          height: 38,
          width: 260,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 8,
          padding: -20
        },
        selectorbutton: {
            backgroundColor: 'white',
            marginTop: 50,
            height: 78,
            width: 371,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 30,
            marginBottom: 5
          },
        SaveABite: {
          fontSize: 80,
          color: 'white',
          textShadowColor: 'rgba(0, 0, 0, 0.75)',
          textShadowOffset: { width: -2, height: 9 },
          textShadowRadius: 10,
          marginBottom: 100
        },
        text: {
          color: 'black',
          fontweight:'bold',
          fontSize: 50,
          textShadowColor: 'rgba(0, 0, 0, 0.75)',
          textShadowOffset: { width: -0.1, height: 0 },
          textShadowRadius: 10,
        },
        prompt: {
          marginBottom: 10,
          fontSize: 40,
          fontWeight: "bold",
          color: 'white',
        },
        title:{
          fontSize:80,
          fontWeight: "bold",
          justifyContent: 'flex-start'
        },
        input:{
          color: 'white',
          fontSize: 20,
          height: 10,
          margin: 12,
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
          height: height,
          alignItems: 'center',
          justifyContent: 'center',
          padding:10
        },
        backbutton:{
          marginRight: 370,
          marginBottom: 700,
          opacity: 0,
        },
        backbutton1:{ 
            marginRight: 370,
            marginBottom: 700,
            opacity: 0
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
            width: 371,
        },
        circle: {
            backgroundColor: 'white',
            height: 500,
            width: 500,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 500,
        },
        absolute: {
            flex: 1,
            position: 'absolute',
        },
        main: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
        },
        usertext: {
            fontSize: 20,
            color: 'white',
        },
        searchbutton: {
            backgroundColor: 'transparent',
            height: 90,
            width: 90,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 20,
            opacity: 1,
            marginLeft: 160
        },
        inputcontainer: {
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 20,
          padding: 5,
          width: 371,
          height: 78,
        },
        queryinput:{
            fontSize: 20,
            marginRight: 40,
        },
        loadingContainer: {
          position: 'absolute',
          top: '50%',
          left: '50%',
        },
        errorContainer: {
          position: 'absolute',
          top: '50%',
          left: '50%',
        },
        map: {
          width: 400,
          height: 400,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: 'white',
        },
        header: {
          marginTop: 500,
          marginBottom: 100,
          fontSize: 40,
          fontWeight: "bold",
          color: 'white',
        }
        
})
export default styles