import {SafeAreaView, StyleSheet,Text} from 'react-native'
import { useUser } from '../../hooks/useUser'
import React from 'react'
// components
import ThemedView from '../../components/ThemedView' // import is must
import Spacer from '../../components/Spacer'
import ThemedText from '../../components/ThemedText'
import ThemedButton from '../../components/ThemedButton'

const Profile= () => {

const {logout,user} = useUser()   // why user becoz we mention user data

  return (

    
    <SafeAreaView style={styles.area}>

   <ThemedView style={styles.container }> 

   
   <ThemedText style ={styles.heading} title={true}>
    {user.email}
   </ThemedText> 
   <Spacer/>

   <ThemedText> Time to start reading some books...</ThemedText>
   <Spacer/>

<ThemedButton onPress = {logout}>
<Text style={{color:"#f2f2f2"}}> Logout </Text>

</ThemedButton>

   </ThemedView>

   </SafeAreaView>

  )
}

export default Profile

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
