import { Pressable,StyleSheet, Text } from 'react-native'
import React from 'react'
import {Colors} from '../constants/Colors'

const ThemedButton = ({style,...props}) => {
  return (

    <Pressable style = {({pressed})=>
        [styles.btn, pressed && styles.pressed,style]}
        {...props}
        />
     
  )
}

export default ThemedButton

const styles = StyleSheet.create({
    btn:{
        borderRadius:6,
        marginVertical:15,
        padding:15,
        width:"150",
        alignItems:"center",
        backgroundColor:Colors.primary,
    },

    pressed:{
     opacity:0.8
    }
})