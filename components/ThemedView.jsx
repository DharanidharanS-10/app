import { StyleSheet,useColorScheme, View } from 'react-native'
import React from 'react'
import {Colors} from "../constants/Colors"


//themeviwed for colors are calling in main screen
const ThemedView = ({style, ...props}) => {


//  props are used to pass data from a parent component to a child component.
//They make components reusable and dynamic.
// style, ...props mean style used in other files also

    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light

  return (
    <View style ={[{backgroundColor: theme.background},style]}
    {...props}
     /> // backgroundcolor for mainscreen.style and props mention
    
  )
}

export default ThemedView

const styles = StyleSheet.create({})