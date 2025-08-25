import { zodResolver } from '@hookform/resolvers/zod';
import React, {  useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as z from "zod";
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';
import { authContext } from '../Context/AuthContext';

// import { authContext } from '../Context/AuthContext';




function ChangePassword() {
    const  { logOut:contextlogOut } = useContext(authContext)
const navigate = useNavigate()
//  const {UserToken} = useContext(authContext)

const [isLoading, setIsLoading] = useState(false)

const Schema =z.object({
  "password":z.string().nonempty("Password is required").regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "password mast statr uppercase and includes numbers and special chars"),
  "newPassword":z.string().nonempty("Password is required").regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "password mast statr uppercase and includes numbers and special chars"),
})




async function SendData(values){

 

  setIsLoading(true)
  try {
    const {data} = await axios.patch("https://linked-posts.routemisr.com/users/change-password", values,{
        headers:{
            token:localStorage.getItem("token")
        }
    })
  console.log(data);

  setIsLoading(false)
  toast.success(data.message)
//   localStorage.setItem("token", data.token)
  console.log(data.token);
contextlogOut()
  navigate("/signin")
  } catch (e) {
    setIsLoading(false)
    toast.error(e.response.data.error)

    
  }

}
const {register , handleSubmit, formState:{errors , touchedFields}}=useForm({
defaultValues:{

"password":"",
"newPassword":""

},
resolver: zodResolver(Schema)
})

  return (
   <section className='my-10 p-10 md:w-1/2 w-11/12 m-auto  '>
<h1 className='text-center text-blue-600 font-medium dark:text-blue-500  text-4xl md:text-5xl  mb-9'>Linked Posts</h1>
<div className='shadow-lg dark:bg-base-100 py-10 px-12 md:px-16 shadow-base-500/30 dark:shadow-blue-300/50'>
  <h2 className='md:text-3xl text-2xl text-blue-600  dark:text-blue-500  mb-8 g  font-medium'>Change Password</h2>
<form onSubmit={handleSubmit(SendData)}>
  {/* name */}



{/* email */}
<input type="password" placeholder="Type your Password..." className="input mb-5  w-full border-blue-400 rounded-lg focus: shadow-blue-300  focus:shadow-[0px_0px_6px] focus:outline-0  "  id="password" {...register("password")} />
{errors?.password && touchedFields?.password && (<p className='text-red-500 mb-3'>{errors?.password?.message}</p>)}

{/* password */}
{/* <label htmlFor="pass" className='absolute '>iuhu</label> */}
<input type="password" placeholder="Type your New Password..." className="input mb-5  w-full border-blue-400 rounded-lg focus: shadow-blue-300  focus:shadow-[0px_0px_6px] focus:outline-0   " id="newpassword" {...register("newPassword")}   />
{errors?.newPassword && touchedFields?.newPassword && (<p className='text-red-500 mb-3'>{errors?.newPassword?.message}</p>)}


<button type='submit' className='btn bg-blue-600 text-white dark:bg-blue-500 rounded-lg w-full  mb-5'>{isLoading? <i class="fa-duotone fa-solid fa-spinner fa-spin"></i>:'Change Password'}</button>


</form>
</div>
   </section>
  )
 
}

export default ChangePassword