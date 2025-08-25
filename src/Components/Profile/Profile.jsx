import React, {  useContext, useRef, useState } from 'react'
import AddPost from '../AddPost/AddPost'
import axios from 'axios'
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { jwtDecode } from "jwt-decode";
import Posts from '../Posts/Posts';
import toast from 'react-hot-toast';

import Navbar from '../Navbar/Navbar';
import { authContext } from '../Context/AuthContext';
import { Helmet } from 'react-helmet';
// import AuthContextProfile from '../Context/AuthContextProfile';
// import { authContext } from '../Context/AuthContext';
// import { AuthContextProfile } from '../Context/AuthContextProfile';

function Profile() {
  const  {photo,name,isLoading:loadingPro} = useContext(authContext)
 



//upload photo



// const [ImgUser, setImgUser] = useState("")
const [imgFile, setimgFile] = useState("")

// console.log(dataPro);
const {user:LogedUserId} = jwtDecode(localStorage.getItem("token"))


const ImgeProfile  = useRef("")
function handelImg(){
const formData = new FormData()
// const file = ImgeProfile.current.files[0]
 setimgFile(ImgeProfile.current.files[0])
    
      formData.append("photo", imgFile)
          console.log(formData,"if2");
   
  

// console.log(dataUser);
  return axios.put("https://linked-posts.routemisr.com/users/upload-photo",formData,{
    headers:{
      token:localStorage.getItem("token")
    }
  })
  // console.log(ImgeProfile.current.files[0]);
}
 const queryClient =  useQueryClient()
const {mutate } = useMutation({
mutationFn:handelImg,
onSuccess:(data) =>{
 toast.success(data.data.message)
 console.log(data);
   ImgeProfile.current = ""
  setimgFile("")
 queryClient.invalidateQueries({
     queryKey:["dataPro"],
 })
},
  onError:(e)=>{
    toast.error(e.response.data.error)
console.log(e.response.data.error);

  }
})


  function getUserPosts(){
    return axios.get(`https://linked-posts.routemisr.com/users/${LogedUserId}/posts`,{
      headers:{
      token:localStorage.getItem("token")
      }
    })
  }
const {data,isLoading} = useQuery({
  queryKey:["userPosts"],
  queryFn:getUserPosts
 })


if (isLoading) {
   return <div className='h-screen flex justify-center items-center text-blue-500'>
<span className="loading loading-bars loading-xl"></span>
   {/* <i className="fa-solid fa-spinner fa-flip-horizontal  fa-spin fa-3x"></i> */}
    </div>
}
//     function DataProfile(){
//         return axios.get("https://linked-posts.routemisr.com/users/profile-data",{
//             headers:{
//                 token:localStorage.getItem("token")
//             }
//         })
//     }

// const {data:UserData}  = useQuery({
//     queryKey:["dataPro"],
//     queryFn:DataProfile,

// })


//   const photo = UserData?.data?.user?.photo || img
//   const name = UserData?.data?.user?.name || "User"
if (loadingPro) {
 return<div className="flex w-52 flex-col gap-4">
  <div className="flex items-center gap-4">
    <div className="skeleton h-16 w-16 shrink-0 rounded-full"></div>
    <div className="flex flex-col gap-4">
      <div className="skeleton h-4 w-20"></div>
      <div className="skeleton h-4 w-28"></div>
    </div>
  </div>
  <div className="skeleton h-32 w-full"></div>
</div> 
}

  return (

      <section className=' bg-gray-100  dark:bg-base-100 h-screen pt-24'>
               <Helmet>

             
                <title>Profile-{name}</title>
               
            </Helmet>
<div className=' bg-gray-100  dark:bg-base-100 '>

<div className='mb-7 rounded-xl md:w-2/3 lg:w-1/2 mx-auto  bg-white dark:bg-base-200 p-5 shadow-xl flex justify-center items-center flex-col'>

    <div className=" rounded-full mb-5 relative">
      <div className='avatar w-28'>

      <img src={photo} className='rounded-full w-100'/>
<label for="upload" className="cursor-pointer inline-flex items-center rounded-full gap-2 px-2 py-2 absolute end-0 z-40 dark:bg-base-100 bg-white bottom-1 text-white shadow-md ">
<i class="fa-regular fa-camera text-black dark:text-white"></i>
  
</label>
      </div>
    </div>
<input id="upload" type="file" accept="image/*" onChange={(e)=>{
  handelImg()
mutate(e.target.files[0])
console.log(e.target.files[0]);

}}  ref={ImgeProfile} className="hidden" />
<h2 className='text-center text-3xl font-medium '>{name}</h2>


</div>

      <div className='dark:border-1 border-gray-600 mb-5 rounded-xl border-solid md:w-2/3 lg:w-1/2 mx-auto bg-white dark:bg-base-200 p-5 shadow-xl'>
  <AddPost photo={photo} name={name} />
</div>
  { data?.data?.posts.map(function(post , idx){return <Posts key={idx} post={post} profile = {false} photo={photo}/>}) }
</div>
      </section>
  )
}

export default Profile