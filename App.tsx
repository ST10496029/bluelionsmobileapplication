
import React from 'react';
import { StyleSheet, Text, View, Button, Image} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

type RootStackParamList = {
homePage : undefined; sixMonthCourses: undefined; firstAid:undefined; sewing:undefined;landScaping:undefined; lifeSkills:undefined;
sixWeekCourses: undefined; childMinding: undefined; cooking: undefined; gardenMaintenance:undefined;
calculateTotal: undefined;
};

const Stack = createNativeStackNavigator
<RootStackParamList>();

function 
homePage ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
    <Image source={require('./assets/logo.png')} style={styles.logo}/>
  <Text>radebe precious's empowering the nation </Text>
  <Button title='6 week courses' onPress={() => navigation.navigate('sixWeekCourses')}/> 
      <Button title='6 month courses' onPress={() => navigation.navigate('sixMonthCourses')}/> 
        <Button title='calculate total' onPress={() => navigation.navigate('calculateTotal')}/> 
        </View>
);
}
function 
sixWeekCourses ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>below are the six six Week Courses</Text>
  <Button title='child minding' onPress={() => navigation.navigate('childMinding')}/> 
    <Button title='cooking' onPress={() => navigation.navigate('cooking')}/> 
      <Button title='garden maintenance' onPress={() => navigation.navigate('gardenMaintenance')}/> 
        </View>
);
}
function 
childMinding 
({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>child Minding Desription </Text> 
        </View>
);
}
function 
cooking ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>cooking description </Text> 
        </View>
);
}
function 
gardenMaintenance ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>garden maintainence</Text> 
        </View>
);
}
function 
sixMonthCourses ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>below are the six sixMonthCourses </Text>
  <Button title='first Aid' onPress={() => navigation.navigate('firstAid')}/> 
    <Button title='sewing' onPress={() => navigation.navigate('sewing')}/> 
        <Button title='landScaping' onPress={() => navigation.navigate('landScaping')}/> 
            <Button title='life Skills' onPress={() => navigation.navigate('lifeSkills')}/> 
        </View>
);
}
function 
firstAid ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>firstAid description</Text> 
        </View>
);
}
function 
sewing ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>sewing description</Text> 
        </View>
);
}
function landScaping ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>landScaping</Text> 
        </View>
);
}
function lifeSkills ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>lifeSkills description</Text> 
        </View>
);
}
function calculateTotal ({ navigation }: { navigation:any }) {
return (
  <View style={styles.container}>
  <Text>radebe precious's empowering the nation </Text>
        </View>
);
}
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='homePage' component={homePage}/> <Stack.Screen name='sixWeekCourses' component={sixWeekCourses}/>
    <Stack.Screen name='childMinding' component={childMinding}/>
         <Stack.Screen name='cooking' component={cooking}/>
 <Stack.Screen name='gardenMaintenance' component={gardenMaintenance}/>
            <Stack.Screen name='sixMonthCourses' component={sixMonthCourses}/>
    <Stack.Screen name='firstAid' component={firstAid}/>
                                   <Stack.Screen name='sewing' component={sewing}/>
<Stack.Screen name='landScaping' component={landScaping}/>
            <Stack.Screen name='lifeSkills' component={lifeSkills}/>
                                  <Stack.Screen name='calculateTotal' component={calculateTotal}/> </Stack.Navigator>
      </NavigationContainer>
  );
}
const styles = StyleSheet.create({
  logo: {
  width: 300,    
  marginBottom: 300, 
  resizeMode: 'contain', 
},
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
