import {SafeAreaView, StyleSheet } from 'react-native'
import React from 'react'
// components
import ThemedView from '../../components/ThemedView' // import is must
import Spacer from '../../components/Spacer'
import ThemedText from '../../components/ThemedText'

const Create = () => {
  return (


    <SafeAreaView style={styles.area}>

   <ThemedView style={styles.container }> 

   <ThemedText style ={styles.heading} title={true}>
    Add a New Book
   </ThemedText> 
   <Spacer/>

   </ThemedView>

   </SafeAreaView>

  )
}

export default Create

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
  
},

})
