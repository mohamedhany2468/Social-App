import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import React from 'react'
import toast from 'react-hot-toast';
import { useParams } from 'react-router';

function UserInfo({Name ,date , ImgProfile,idComment,idCommentUser}) {
const {user:LogedUserId} = jwtDecode(localStorage.getItem("token"))
  console.log(idComment);
  const {id} =useParams()
function deleteComment(){
  return axios.delete(`https://linked-posts.routemisr.com/comments/${idCommentUser}`,{
    headers:{
      token:localStorage.getItem("token")
    }
  })
}
const QueryClient = useQueryClient()
const {mutate , isPending} =useMutation({
  mutationFn:deleteComment,
 onSuccess:(data) =>{
  toast.success(data.data.message)
  QueryClient.invalidateQueries({
    queryKey:["post" , id],
  })
 },
   onError:(e)=>{
    toast.error(e.response.data.error)
console.log(e.response.data.error);

  }
  
})


  return (
<div className='flex justify-between   mb-5'>
     <div className='flex'>
       <div className="avatar rounded-full me-4">
    <div className="w-12 rounded-full">
      <img src={ImgProfile} className='rounded-full'/>
    </div>
  </div>

<div >
  <h2 className='font-semibold'>{Name}</h2>
  <p className='text-sm text-gray-500'>{date}</p>
</div>
      </div>


 {idComment === LogedUserId &&
<details className="dropdown dropdown-left">
  <summary className="btn  m-1">  <i className="fa-solid fa-ellipsis"></i></summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm text-red-700">
    <li><button onClick={mutate} >{isPending?<i className="fa-duotone fa-solid fa-spinner fa-spin"></i>: "Delete"}</button></li>

  </ul>
</details>
}
</div>



    
  )
}

export default UserInfo