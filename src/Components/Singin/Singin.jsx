import { zodResolver } from '@hookform/resolvers/zod';
import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as z from "zod";
import axios from 'axios';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router';
import { authContext } from '../Context/AuthContext';
function Singin() {

 const {UserToken} = useContext(authContext)

const [isLoading, setIsLoading] = useState(false)
const [HidePass, setHidePass] = useState(false)
const navigate = useNavigate()
const Schema =z.object({
  "email":z.string().nonempty("Email is required").email("Invalid email addrees"),
  "password":z.string().nonempty("Password is required").regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "password mast statr uppercase and includes numbers and special chars"),
})




async function SendData(values){

 

  setIsLoading(true)
  try {
    const {data} = await axios.post("https://linked-posts.routemisr.com/users/signin", values)
  console.log(data);

  setIsLoading(false)
  toast.success(data.message,{
    style:{

      background: '#333',
      color: '#fff',
    },
  })
  localStorage.setItem("token", data.token)
  UserToken(data.token)
  navigate("/home")
  } catch (e) {
    setIsLoading(false)
    toast.error(e.response.data.error)

    
  }

}
const {register , handleSubmit, formState:{errors , touchedFields}}=useForm({
defaultValues:{

    "email":"",
    "password":"",

},
resolver: zodResolver(Schema)
})


function togglShowePass(){
  setHidePass((prev) => !prev)
}


  return (
   <section className='my-10 p-10 md:w-1/2 w-11/12 m-auto  '>
<h1 className='text-center text-blue-600 font-medium dark:text-blue-500  text-4xl md:text-5xl  mb-9'>Linked Posts</h1>
<div className='shadow-lg dark:bg-base-100 py-10 px-12 md:px-16 shadow-base-500/30 dark:shadow-blue-300/50'>
  <h2 className='md:text-3xl text-2xl text-blue-600  dark:text-blue-500  mb-8 g  font-medium'>Login Now</h2>
<form onSubmit={handleSubmit(SendData)}>
  {/* name */}



{/* email */}
<input type="email" placeholder="Type your Email..." className="input mb-5  w-full border-blue-400 rounded-lg focus: shadow-blue-300  focus:shadow-[0px_0px_6px] focus:outline-0  "  id="email" {...register("email")} />
{errors?.email && touchedFields?.email && (<p className='text-red-500 mb-3'>{errors?.email?.message}</p>)}

{/* password */}
{/* <label htmlFor="pass" className='absolute '>iuhu</label> */}
<div  className='relative '>

<input type={HidePass? "text" :"password"} placeholder="Type your Password..." className="focus:outline-0  w-full input  mb-5  border-blue-400 rounded-lg  focus:shadow-blue-300  focus:shadow-[0px_0px_6px] " id="password" {...register("password")}   />
{HidePass?
<i class="fa-solid fa-eye-slash absolute right-3 top-1/3 z-30 -translate-y-1/2 cursor-pointer" onClick={togglShowePass}></i>:

<i class="fa-solid fa-eye absolute right-3 top-1/3 z-30 -translate-y-1/2 cursor-pointer" onClick={togglShowePass}></i>
}
</div>
{errors?.password && touchedFields?.password && (<p className='text-red-500 mb-3'>{errors?.password?.message}</p>)}


<button type='submit' className='btn bg-blue-600 text-white dark:bg-blue-500 rounded-lg w-full  mb-5'>{isLoading? <i class="fa-duotone fa-solid fa-spinner fa-spin"></i>:'Login'}</button>
<p>Not registered? <Link to='/register' className='text-blue-600 dark:text-blue-500 font-medium'>Create account</Link></p>

</form>
</div>
   </section>
  )
 
}

export default Singin