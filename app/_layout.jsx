import {StyleSheet, Text, View,useColorScheme } from 'react-native' // import useColorScheme
import React from 'react'
import{Stack} from 'expo-router' // import slot
import {Colors} from '../constants/Colors'  //import
import {StatusBar} from 'expo-status-bar'
import { UserProvider } from '../contexts/UserContext'

// A <Stack /> is a placeholder where the child screen (like home.js, about.js) will be rendered inside your layout.
//It works together with RootLayout.
// Main thing is its create back button

const RootLayout = () => {


// this after go app.json change "userInterfaceStyle": "dark"

const colorScheme = useColorScheme()
const theme = Colors[colorScheme] ?? Colors.light // this mean  in colorscheme what color that is in app.json userInterfaceStyle print or light color is print

  return (
    // index is file so we give home name for back button
    // about is file so we give About name for back button
    // contact is file so we give Contact name for back button. headerShown:false back button not shown
   
    
    <UserProvider>
       <StatusBar style ="auto"/>

        <Stack screenOptions={{
            headerStyle:{backgroundColor:theme.navBackground}, 
            headerTintColor: theme.title 
        }}>
           <Stack.Screen name ="index" options={{title: "Home",headerTitleAlign: "center",}} />
           
            <Stack.Screen name ="(auth)" options={{title: "Back",headerShown: true}} />

            <Stack.Screen name ="(dashboard)" options={{title: "Back",headerShown: true}} />

        

        </Stack>
        </UserProvider>
        
    
  )
}

export default RootLayout

const styles = StyleSheet.create({})