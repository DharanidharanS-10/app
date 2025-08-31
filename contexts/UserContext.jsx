// simply explain
/*
1. createcontent is global 
2. userprovider create prop name children and usestate for user giving value store 
3. so usestate create two thing user value get,setuser mean we given value stored
4. setuser for login,register,logout details
5. async used setuser if email is correct it store in setuser
6. provider values using props is user,login,register,logout . why provider we use this value in other files also with the help of props
*/


import { useEffect,createContext, useState } from 'react'
import {account} from '../lib/appwrite' // import from appwrite.js
import { ID } from 'react-native-appwrite'// import new

export const UserContext = createContext() // Createcontext a global box where we will store user data.

export function UserProvider({children}) { //provides the user state and functions (login, register, logout) to all children components.

  const [user, setUser] = useState(null)  // keeps track of current user (null = no one logged in)

  const [authChecked, setAuthChecked] = useState(false) // why we mention false becox it mean empty 


  async function login(input, password) {  // later: call API, check credentials // if success → setUser({email})
        
    // for creating new counts
    try{
     await account.createEmailPasswordSession(input,password)
     const response =await account.get()
     setUser(response)

    }catch(error){
    throw Error(error.message)   // after we go login becoz it work in register
    }
  }


  // later: call API to create account // if success → setUser({email})
  async function register(input, password) {

    try{                                                  
    await account.create(ID.unique(),input,password)
    await login(input,password) // why we mention becoz we created register after it not automatically login so we call await login

    }catch(error){
        throw Error(error.message) // after we go register becoz it work in register
    }
  }

  async function logout() { // later: clear session/token // user logged out
    await account.deleteSession("current")
    setUser(null)   // setuser mean user data delete  // go to the profile
  }


  async function getIntialUserValue(){
    try{
       const response = await account.get()  // its  response mean data fetch in getintial
       setUser(response)

    }catch(error){
        setUser(null)  // if error its null

    }finally{
     setAuthChecked(true) // it check we got an user data
    }
  }

// we call in useeffect
  useEffect(()=>{         
    getIntialUserValue()
  }, [])                 // and data stored in []  this mean dat showed in go see that dat in profilr

  return (
    // // value={{ user, login, register, logout }} means any child component
    <UserContext.Provider value={{ user, login, register, logout ,authChecked}}> 
      {children}
    </UserContext.Provider>
  )
}
