import {SafeAreaView, StyleSheet } from 'react-native'
import React from 'react'
// components
import ThemedView from '../../components/ThemedView' // import is must

import Spacer from '../../components/Spacer'
import ThemedText from '../../components/ThemedText'

const Books= () => {
  return (


    <SafeAreaView style={styles.area}>

   <ThemedView style={styles.container }> 

   <Spacer/> 
   <ThemedText style ={styles.heading} title={true}>
    Your Reading List
   </ThemedText> 
  

   </ThemedView>

   </SafeAreaView>

  )
}

export default Books

const styles = StyleSheet.create({


  container:{ // container is stylesheet object
    flex:1,
    alignItems: "center",
    justifyContent: "center"
  },

  heading:{
    fontWeight:"bold",
    fontSize:18,
    textAlign:"center",
  },

 area:{
  flex: 1,
  backgroundColor: "#f5f5f5",
},

})
