// import React, { useEffect, useState } from 'react'
import UserInfo from '../UserInfo/UserInfo'
// import x  from './Home.module.css'
import Posts from '../Posts/Posts'
import axios from 'axios';

// import { map } from 'zod';
import { useQuery } from '@tanstack/react-query';
import AddPost from '../AddPost/AddPost';
import { Helmet } from 'react-helmet';




function Home() {

function getPosts(){
return axios.get("https://linked-posts.routemisr.com/posts?page=LAST_PAGE&limit=100&sort=-createdAt",{
  headers:{
    token:localStorage.getItem("token")
  }
})
}
 const{data , isLoading} = useQuery({
  queryKey:["AllPosts"],
  queryFn:getPosts,
})
console.log(data,"data");
console.log(isLoading,"isloading");
console.log(data);



if (isLoading) {
   return <div className='h-screen flex justify-center items-center text-blue-500'>
<span className="loading loading-bars loading-xl"></span>
   {/* <i className="fa-solid fa-spinner fa-flip-horizontal  fa-spin fa-3x"></i> */}
    </div>
}
  return (
    <>
      <section className=' bg-gray-100  dark:bg-base-100  pt-24 overflow-x-hidden'>
           <Helmet>
             
                <title>Home</title>
               
            </Helmet>
          

      <div className='dark:border-1 border-gray-600 mb-5 rounded-xl border-solid w-full md:w-2/3 lg:w-1/2 mx-auto bg-white dark:bg-base-200 p-5 shadow-xl'>
  <AddPost />
</div>
<div>

  { data?.data?.posts.map(function(post , idx){return <Posts key={idx} post={post}/>}) }
</div>
     
      </section>
    </>

    

  )
}

export default Home