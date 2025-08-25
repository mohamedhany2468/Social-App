import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React, { useState } from 'react'

import toast from 'react-hot-toast';
import { Link } from 'react-router';

function CommentForm({id,Com}) {




  const [Content, setContent] = useState("")

//  async function sendComment() {
   
//     const Values = {
      
//     content:Content,
//     post:id,

//     }

//     try {
//       const {data} = await axios.post("https://linked-posts.routemisr.com/comments",Values, {
//         headers:{
//          token:localStorage.getItem("token") 
//         }
//       })
//       console.log(data);
//       toast.success(data.message)
      
//     } catch (error) {
//       console.log(error);
//       toast.error(error.data.response.error)
      
//     }


//      console.log(Values);
//   }

const queryClient =useQueryClient()
function sendComment(){
   const Values = {
      
    content:Content,
    post:id,

    }
  return axios.post("https://linked-posts.routemisr.com/comments",Values,{
    headers:{
      token:localStorage.getItem("token")
    }
  })
}

const {isPending , mutate} = useMutation({
  mutationFn:sendComment,
onSuccess:(data)=>{
console.log(data.data.message);
toast.success(data.data.message)
queryClient.invalidateQueries({
  queryKey:["post" , id],
})
setContent("")
},
onError:(e)=>{
console.log(e.response.data.error);
toast.error(e.response.data.error)
}
})




  return (
    <div className='w-11/12 mx-auto mt-5'>
      <div className='text-center block text-blue-500 mb-4 '>
        {Com ? "":
 <Link to={`/postsDateils/${id}`} >All Comments</Link> 
        }
      </div>
      
     
    <div className="join w-full ">
  
    

      <input type="text" placeholder="Your Comment..." className='input mb-5  w-full  rounded-xl   focus:outline-0   ' value={Content} onChange={(e)=> {setContent(e.target.value);}}  required />
    
    
 
  <button onClick={mutate} className="btn ms-2 rounded-full bg-blue-600 join-item">{isPending?<i className="fa-duotone fa-solid fa-spinner fa-spin"></i> :<i className="fa-solid fa-paper-plane"></i>}</button>
</div>
    </div>
  )
}

export default CommentForm