import {Client, Account, Avatars} from 'react-native-appwrite';

export const client = new Client()
.setProject("68adf0c90039bfeef851")
.setPlatform("App.com.dharani")


export const account = new Account(client)
export const avatars = new Avatars(client)