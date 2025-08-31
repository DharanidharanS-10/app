import { StyleSheet, Text, useColorScheme } from 'react-native'
import React from 'react'
import {Colors} from '../constants/Colors'

// false for regular color if we give true its what value we give thats work. these done in refernce places
const ThemedText = ({style, title=false, ...props}) => {
const colorScheme = useColorScheme()
const theme = Colors[colorScheme] ?? Colors.light

// true theme.titlecolor print if false theme.textcolor print
const textColor = title ? theme.title : theme.text
  return (
   
      <Text 
      style={[{color : textColor}, style]}
      {...props}
      />
   
  )
}

export default ThemedText

const styles = StyleSheet.create({})