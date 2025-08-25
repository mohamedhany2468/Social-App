import React from 'react'
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

function HeaderPosts({Name ,date , ImgProfile,PostId,DelPostId}) {
const {user:LogedUserId} = jwtDecode(localStorage.getItem("token"))



function DeletePosts(){
    return axios.delete(`https://linked-posts.routemisr.com/posts/${DelPostId}`,{
        headers:{
            token:localStorage.getItem("token")
        }
    })
}

const QueryClient = useQueryClient()

const {mutate, isPending} =useMutation({
    mutationFn:DeletePosts,
    onSuccess:(data)=>{
console.log(data);
toast.success(data.data.message)

QueryClient.invalidateQueries({
      queryKey:["userPosts"],
})
    },
    onError:(e)=>{
console.log(e);

toast.success(e.response.data.error)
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
{PostId === LogedUserId &&
<details className="dropdown dropdown-left">
  <summary className="btn  m-1">  <i className="fa-solid fa-ellipsis"></i></summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><button  className='text-red-700 ' onClick={mutate}>{isPending?<i class="fa-duotone fa-solid fa-spinner fa-spin"></i>:"Delete"}</button></li>

  </ul>
</details>
}

</div>



    
  )
}

export default HeaderPosts