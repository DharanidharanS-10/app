import { useContext} from 'react'
import {UserContext} from '../contexts/UserContext'

export function useUser(){
    const context = useContext(UserContext) // usecontext is global in we call usercontext

    // userprovider is mention in rootlayout if we miss it throw an error 
    
    if(!context){
        throw new Error("useUser must be used within a UserProvider")
    }

    return context
}