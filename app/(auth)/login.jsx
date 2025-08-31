import { StyleSheet, Text,Keyboard,TouchableWithoutFeedback } from 'react-native'
import { useColorScheme } from 'react-native'
import {Link} from 'expo-router' // import must for Links
import { useUser } from '../../hooks/useUser'
import React, { useState } from 'react';
import {Colors} from '../../constants/Colors'
import Ionicons from '@expo/vector-icons/Ionicons'

// Components
import ThemedView from '../../components/ThemedView' 
import Spacer from '../../components/Spacer'
import ThemedText from '../../components/ThemedText'
import ThemedButton from '../../components/ThemedButton'
import ThemedButton2 from '../../components/ThemedButton2'
import ThemedTextInput from "../../components/ThemedTextInput"


const Login = () => {
  // value and set
const [input,setInput] = useState('') // from themedbutton
const [password,setPassword] = useState('')
const [error,setError] = useState(null) // it we we mention seterror 


const {login} = useUser() // from hook

const handleSubmit = async ()=>{
  setError(null) // clear old error before trying again

  try{
   await login(input, password)

  }catch(error){
  setError(error.message)  // we set error message in seterror. error message below that we mention
  }
  }


  
  return (

    <TouchableWithoutFeedback onPress ={Keyboard.dismiss}>

    <ThemedView style={styles.container} >

        
      <ThemedText title={true} style ={styles.title}>
        Login to Your Account
        </ThemedText >

        <Spacer height={20}/>
        <ThemedTextInput 
        style={{width: "80%", marginBottom:20}}
        placeholder="Email "
        keyboardType="default"   // keep it general
        onChangeText={setInput}  // single state like `const [input, setInput] = useState("")`
        value={input}  
      
        />


      <ThemedTextInput 
       style={{width :"80%", marginBottom:20}}
       placeholder="Password"
       onChangeText={setPassword}
       value={password}
       secureTextEntry
       />


      <ThemedButton onPress={handleSubmit}>
       <Text style={{color:"#f2f2f2"}}>Login</Text>
       </ThemedButton>

       <Spacer/>
       {error && <Text style={styles.error}>{error}</Text>}

        <Spacer height={100} />


        <Link href = '/register' asChild> 
        <ThemedButton2 >
        <Text style={{color:"black",transform: [{ scale: 0.8 }]}}>
        Go to Register 
      </Text>
      </ThemedButton2>
      </Link>
      
    </ThemedView>

     </TouchableWithoutFeedback>
  )
}

export default Login

const styles = StyleSheet.create({
    
    container:{ // container is stylesheet object
        flex:1,
        alignItems: "center",
        justifyContent: "center"
      },
    
      title:{
        fontWeight:"bold",
        fontSize:18,
        textAlign : "center",
        //marginBottom:30
      },

      btn:{
        backgroundColor:Colors.primary,
        padding:15,
        borderRadius:6
      },

      pressed:{
        opacity: 0.8
      },

      error:{
        backgroundColor: Colors.error,
        borderRadius:5,
        padding:10,
        borderWidth: 1,
        marginHorizontal: 50,
        borderColor: "#B91C1C",

      }

    
})