// its for dark theme logo

import { Image,useColorScheme} from 'react-native'
import React from 'react'


//Images

import DarkLogo from '../assets/img/darkbook_logo.png'
import LightLogo from '../assets/img/lightbook_logo.png'

const ThemedLogo = ({...props}) => {
    const colorScheme = useColorScheme()
    
    const logo = colorScheme === "dark" ? DarkLogo : LightLogo

  return (
<Image source = {logo} {...props}/>
  )
}

export default ThemedLogo

