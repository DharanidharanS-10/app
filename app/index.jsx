import {SafeAreaView,StyleSheet } from 'react-native'
import React from 'react'
import {Link} from 'expo-router' // import must for Links
import Logo from '../assets/img/lightbook_logo.png' // import must for logos
// components
import ThemedView from '../components/ThemedView' // import is must
import ThemedLogo from '../components/ThemedLogo' // import is must
import Spacer from '../components/Spacer'
import ThemedText from '../components/ThemedText'

const Home = () => {
  return (

    // style we want in view so we mention styles in view
    // title as well
    // margin is we directly mention

// themeview for background color add in index page so we dont separately create
// colorscheme becoz we already create themeview in props so we used that

    <SafeAreaView style={styles.area}>

   <ThemedView style={styles.container }> 

  <ThemedLogo  />
  <Spacer height ={20}/>

  <ThemedText style ={styles.title} title={true}>
    BOOKS SHELFIE
    </ThemedText>

  <Spacer height ={30}/>
  <ThemedText> Reading App</ThemedText>
  <Spacer />

 <Link href="/register" style={styles.link}>
 <ThemedText>  Register Page  </ThemedText>
 </Link>

 <Link href="/login" style={styles.link}>
 <ThemedText> Login Page </ThemedText>
 </Link>

 <Link href="/profile" style={styles.link}>
 <ThemedText>  Profile Page  </ThemedText>
 </Link>

</ThemedView>

</SafeAreaView>

  )
}

export default Home

const styles = StyleSheet.create({


  container:{ // container is stylesheet object
    flex:1,
    alignItems: "center",
    justifyContent: "center"
  },

  title:{
    fontWeight:"bold",
    fontSize:18,
    fontFamily:"monospace",
  },


 link:{
  marginVertical: 10,
  borderBottomWidth:1,
 },

 area:{
  flex: 1,
},

})
