import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'
import img from "./../../assets/83bc8b88cf6bc4b4e04d153a418cde62.jpg"



export const authContext =  createContext()

function AuthContextProvider({children}) {
const [token, setToken] = useState(null)

function UserToken(tkn){
    setToken(tkn)
}
console.log(token);
useEffect(function(){
if (localStorage.getItem("token")) {
    setToken(localStorage.getItem("token"))
}
},[])

function logOut(){
    localStorage.removeItem("token")
    setToken(null)
}

    function DataProfile(){
        return axios.get("https://linked-posts.routemisr.com/users/profile-data",{

            headers:{
                token:localStorage.getItem("token")
            }
        })
    }

const {data,isLoading}  = useQuery({
    queryKey:["dataPro"],
    queryFn:DataProfile,

})


  const photo = data?.data?.user?.photo || img
  const name = data?.data?.user?.name || "User"







  return (
    <authContext.Provider value={
        {
            token,
            UserToken,
            logOut,
            photo,
            name,
            isLoading
        }
    }>
{children}
    </authContext.Provider>
  )
}

export default AuthContextProvider