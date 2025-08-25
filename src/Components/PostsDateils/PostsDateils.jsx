import {  useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import Posts from '../Posts/Posts'
import { useParams } from 'react-router'
import CommentForm from '../CommentForm/CommentForm'
import { Helmet } from 'react-helmet'

function PostsDateils() {

const {id} =useParams()
function getSinglePost(){
    return axios.get(`https://linked-posts.routemisr.com/posts/${id}`,{
        headers:{
            token:localStorage.getItem("token")
        }
    })
}

const {data , isLoading} = useQuery({
queryKey:["post" , id],
queryFn:getSinglePost,
})
console.log(data);

if (isLoading) {
   return <div className='h-screen flex justify-center items-center text-blue-500'>
<span className="loading loading-bars loading-xl"></span>
   {/* <i className="fa-solid fa-spinner fa-flip-horizontal  fa-spin fa-3x"></i> */}
    </div>
}
  return (
    <div className='pt-20 bg-gray-100  dark:bg-base-100 '>
             <Helmet>

             
                <title>PostDateils-{data.data.post.user.name}</title>
               
            </Helmet>
     <Posts post={data.data.post} isPostsDateils={true}/>


    </div>
  )
}

export default PostsDateils