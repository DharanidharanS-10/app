import {useRouter} from "expo-router"
import {useUser} from "../../hooks/useUser"
import {useEffect} from "react"
import { Text } from "react-native";

const UserOnly = ({children})=>{ // prop
    const {user,authChecked} = useUser() // its for user data and authchecking
    const router = useRouter() // global we mention

    useEffect(() =>{
        if(authChecked && user === null){  // useeffect check its authchecked userdata if its null go to the login page
            router.replace('/login')
        }
    }, [user,authChecked])  // its the userdata, authchecked

    if(!authChecked || !user){   // if any one of this is not its loading
        return(
            <Text>Loading</Text>
        )
    }

    return children   // return check again top to bottom
}

export default UserOnly