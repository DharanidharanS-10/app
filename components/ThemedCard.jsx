//ThemeCard → A reusable card that automatically adapts to the current theme.
//themecard for colors are calling in navbar,panel,container

import {StyleSheet, useColorScheme, View } from 'react-native'
import React from 'react'
import {Colors} from "../constants/Colors"


const ThemedCard = ({style, ...props}) => {
// style is a props are used to pass data from a parent component to a child component.
//They make components reusable and dynamic.

    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light

  return (
    <View style ={[{backgroundColor: theme.uiBackground}, styles.card, style]}
    {...props}
     /> //theme.uibackgroundcolor for ui,panel
     // style and props mention
   
  )
}

export default ThemedCard

const styles = StyleSheet.create({
  card:{
    borderRadius:5,
    padding: 20,
  }
})