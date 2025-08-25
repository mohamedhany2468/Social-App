import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
// import React from 'react'
// import Profile from '../Profile/Profile'

function AuthContextProfile() {
    
    function DataProfile(){
        return axios.get("https://linked-posts.routemisr.com/users/profile-data",{
            headers:{
                token:localStorage.getItem("token")
            }
        })
    }

const {data:dataUser}  = useQuery({
    queryKey:["dataPro"],
    queryFn:DataProfile,

})
console.log(dataUser);

//   return (
// //  <Profile dataUser={data}/>
//   )
}

export default AuthContextProfile