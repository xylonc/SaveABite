import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Bizadd from './screens/bizadd';
import Bizadd2 from './screens/bizadd2';
import Bizadmin from './screens/bizadmin';
import Bizdescription from './screens/bizdescription';
import Bizfoodmenu from './screens/bizfoodmenu';
import Bizlistings from './screens/bizlistings';
import Bizlogin from './screens/bizlogin';
import Bizregis from './screens/bizregis';
import Bizupdate from './screens/bizupdate';
import Gps from './screens/gps';
import Gpsprompt from './screens/gpsprompt';
import Selector from './screens/selector';
import Start from './screens/start';
import Trackereditor from './screens/trackereditor';
import Trackeroveriew from './screens/trackeroverview';
import Userlogin from './screens/userlogin';
import Userprofile from './screens/userprofile';
import Userregis from './screens/userregis';
import Userupdate from './screens/userupdate'; 

const Stack = createStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="start">
        <Stack.Screen name="bizadd" component={Bizadd} options = {{ headerShown: false }}/>
        <Stack.Screen name="bizadd2" component={Bizadd2} options = {{ headerShown: false }}/>
        <Stack.Screen name="bizadmin" component={Bizadmin} options = {{ headerShown: false }}/>
        <Stack.Screen name="bizdescription" component={Bizdescription} options = {{ headerShown: false }}/>
        <Stack.Screen name="bizfoodmenu" component={Bizfoodmenu} options = {{ headerShown: false }}/>
        <Stack.Screen name="bizlistings" component={Bizlistings} options = {{ headerShown: false }}/>
        <Stack.Screen name="bizlogin" component={Bizlogin} options = {{ headerShown: false }}/>
        <Stack.Screen name="bizregis" component={Bizregis} options = {{ headerShown: false }}/>
        <Stack.Screen name="bizupdate" component={Bizupdate} options = {{ headerShown: false }}/>
        <Stack.Screen name="gps" component={Gps} options = {{ headerShown: false }} />
        <Stack.Screen name="gpsprompt" component={Gpsprompt} options = {{ headerShown: false }}/>
        <Stack.Screen name="selector" component={Selector} options = {{ headerShown: false }}/>
        <Stack.Screen name="start" component={Start} options = {{ headerShown: false }}/>
        <Stack.Screen name="trackereditor" component={Trackereditor} options = {{ headerShown: false }}/>
        <Stack.Screen name="trackeroveriew" component={Trackeroveriew} options = {{ headerShown: false }}/>
        <Stack.Screen name="userlogin" component={Userlogin} options = {{ headerShown: false }}/>
        <Stack.Screen name="userprofile" component={Userprofile} options = {{ headerShown: false }}/>
        <Stack.Screen name="userregis" component={Userregis} options = {{ headerShown: false }}/>
        <Stack.Screen name="userupdate" component={Userupdate} options = {{ headerShown: false }}/>
      </Stack.Navigator>
    </NavigationContainer>

    
  );
}
