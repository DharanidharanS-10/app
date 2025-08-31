import {useRouter} from "expo-router"
import {useUser} from "../../hooks/useUser"
import {useEffect} from "react"
import { Text } from "react-native";


const GuestOnly = ({children})=>{ // prop
    const {user,authChecked} = useUser() // its for user data and authchecking
    const router = useRouter() // global we mention

    useEffect(() =>{
        if(authChecked && user !== null){  // useeffect check its authchecked after, userdata is correct is not null go to the profile page
            router.replace('/profile')
        }
    }, [user,authChecked])  // its the userdata, authchecked

    if(!authChecked || user){   // if authchecked is not checking but user data u have any one is missing  its loading
        return(
            <Text>Loading</Text>
        )
    }

    return children   // return check again top to bottom
}

export default GuestOnly