import axios from 'axios'
import React, {  useContext, useRef, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { authContext } from '../Context/AuthContext';

function AddPost() {
 const queryClient =  useQueryClient()
const ContantPost = useRef("")
const ImgPost = useRef("")
const [viweImg, setViweImg] = useState(null)
  const [img, setImg] = useState("")




  const  {photo} = useContext(authContext)
  
function getAddPost(){
  
  const formData = new FormData()
  if (ContantPost.current.value != "") {
    
    formData.append("body", ContantPost.current.value )
    console.log(formData,"if");
  }

  if (img != "") {
    
    formData.append("image", img)
        console.log(formData,"if2");
  }
  return axios.post("https://linked-posts.routemisr.com/posts",formData,{
    headers:{
      token:localStorage.getItem("token")
    }
  })
}
function handelImg(){
const src =   URL.createObjectURL(ImgPost.current.files[0])
setViweImg(src)
setImg(ImgPost.current.files[0])
}


function handeImgClose(){
  setViweImg(null)
  ImgPost.current = ""
  setImg("")
}


const {mutate , isPending} = useMutation({
  mutationFn:getAddPost,
  onSuccess:(data)=>{
toast.success(data.data.message)
console.log(data.data.message);
ContantPost.current.value = ""
queryClient.invalidateQueries({
  queryKey:["userPosts"],
      
})
handeImgClose()

document.getElementById('my_modal_1').close()
  },
  onError:(e)=>{
    toast.error(e.response.data.error)
// console.log();

  }
})
  


  return (
    <>
    
    
 {/* Open the modal using document.getElementById('ID').showModal() method */}

 <div className='text-blue-500 font-medium   mb-3' >
  Add Post
 </div>
 <div className=' flex  items-center'>
<div>
      <div className="avatar rounded-full me-4">
    <div className="w-12 rounded-full">
      <img src={photo} className='rounded-full'/>
    </div>
  </div>

</div>
<input className="input p-3  my-3 w-full border-1 border-gray-400 rounded-3xl focus:outline-0 " placeholder="What's on Your Mind ...? " onClick={()=>document.getElementById('my_modal_1').showModal()} />

 </div>
<dialog id="my_modal_1" className="modal">
  <div className="modal-box">
    <h3 className="font-bold text-center text-blue-500 mb-5 text-lg">Add Post</h3>
    <textarea  placeholder="Write your thoughts here..." ref={ContantPost} className="textarea textarea-sm w-full mb-5  border-1 border-gray-400 rounded-2xl focus:outline-0 "></textarea>
 
 
   {viweImg?<div className='mt-2  text-end'>
    <i onClick={handeImgClose} class="fa-solid fa-xmark dark:text-white text-black  mb-2"></i>
   
  <img src={viweImg}  className="w-full" alt="" />
</div>:
<div className="flex items-center justify-center w-full">
    <label for="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
            </svg>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
        </div>

        <input id="dropzone-file" onChange={handelImg} ref={ImgPost} type="file" className="hidden" />
    </label>
</div> 
  }





    <div className="modal-action !justify-start">
        <button  className='btn bg-blue-600 me-2 rounded-lg' onClick={mutate}> {isPending?<i class="fa-duotone fa-solid fa-spinner fa-spin"></i>:"Post"}</button>
      <form method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn rounded-lg">Close</button>
      </form>
    </div>
  </div>
</dialog>
    
    </>
  )
}

export default AddPost