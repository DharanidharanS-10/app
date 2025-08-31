// for not show login /register in above

import React from 'react'
import{Stack} from 'expo-router' // import slot
import {StatusBar} from 'expo-status-bar'
import { useUser } from '../../hooks/useUser'
import GuestOnly from '../(auth)/GuestOnly'

const AuthLayout = () => {

  // for user values stored frm hook
const{user} = useUser() 
console.log(user)


  return (
    <GuestOnly>
    <StatusBar style = "auto"/>

     <Stack screenOptions={{headerShown:false,animation:"none"}}/>

     </GuestOnly>
  )
}

export default AuthLayout

