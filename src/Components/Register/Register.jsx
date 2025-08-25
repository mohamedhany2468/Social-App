import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as z from "zod";
import { EMPTY } from 'rxjs/internal/observable/empty';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';
function Register() {




const [HidePass, setHidePass] = useState(false)
const [HiderePass, setHiderePass] = useState(false)

  function togglShowePass(){
  setHidePass((prev) => !prev)
}

  function togglShowerePass(){
  setHiderePass((prev) => !prev)
}


const [isLoading, setIsLoading] = useState(false)
const navigate = useNavigate()
const Schema =z.object({
  "name":z.string().nonempty("Name is required").min(3 , "minimum 3 letters").max(20 , "maxmum 20 letters") ,
  "email":z.string().nonempty("Email is required").email("Invalid email addrees"),
  "password":z.string().nonempty("Password is required").regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "password mast statr uppercase and includes numbers and special chars"),
  "rePassword":z.string().nonempty("Repassword is required").regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "password mast statr uppercase and includes numbers and special chars"),
  "dateOfBirth":z.coerce.date().refine(function(values){
const NewYears = new Date().getFullYear()
const userYears = values.getFullYear()
if (NewYears - userYears  >= 16) {
  return true
}
return false
  }, "> 16"),
  "gender":z.enum(["female","male"])

},z.refine(function(values){
  if (values.password === values.rePassword) {
    return true
  }
  return false
},"Repassword doesnot match"))




async function SendData(values){

  setIsLoading(true)
  try {
    const {data} = await axios.post("https://linked-posts.routemisr.com/users/signup", values)
  console.log(data);

  setIsLoading(false)
  toast.success(data.message,{
    style:{

      background: '#333',
      color: '#fff',
    },
  })
  navigate("/signin")
  } catch (e) {
    setIsLoading(false)
    toast.error(e.response.data.error)

    
  }

}
const {register , handleSubmit, formState:{errors , touchedFields}}=useForm({
defaultValues:{
    "name": "",
    "email":"",
    "password":"",
    "rePassword":"",
    "dateOfBirth":"",
    "gender":""
},
resolver: zodResolver(Schema)
})

function LoginAccount(){
    navigate("/signin")
}



  return (
   <section className='my-10 p-10 md:w-1/2 w-11/12 m-auto  '>
<h1 className='text-center text-blue-600 font-medium dark:text-blue-500  text-4xl md:text-5xl  mb-9'>Linked Posts</h1>
<div className='shadow-lg dark:bg-base-100 py-10 px-12 md:px-16 shadow-base-500/30 dark:shadow-blue-300/50'>
  <h2 className='md:text-3xl text-2xl text-blue-600 font-medium dark:text-blue-500  mb-8 g  '>Register Now</h2>
<form onSubmit={handleSubmit(SendData)}>
  {/* name */}
<input type="text" placeholder="Type your Name..." className="input mb-5  w-full ro border-blue-400 rounded-lg focus: shadow-blue-300 focus:shadow-[0px_0px_6px] focus:outline-0 " id="name" {...register("name")} />
{errors?.name && touchedFields?.name && (<p className='text-red-500 mb-3'>{errors?.name?.message}</p>)}


{/* email */}
<input type="email" placeholder="Type your Email..." className="input mb-5  w-full border-blue-400 rounded-lg focus: shadow-blue-300  focus:shadow-[0px_0px_6px] focus:outline-0  "  id="email" {...register("email")} />
{errors?.email && touchedFields?.email && (<p className='text-red-500 mb-3'>{errors?.email?.message}</p>)}

{/* password */}
{/* <label htmlFor="pass" className='absolute '>iuhu</label> */}
<div  className='relative '>
<input type={HidePass? "text" :"password"} placeholder="Type your Password..." id='pass' className="input mb-5  w-full border-blue-400 rounded-lg focus: shadow-blue-300  focus:shadow-[0px_0px_6px] focus:outline-0   " id="password" {...register("password")}   />
{HidePass?
<i class="fa-solid fa-eye-slash absolute right-3 top-1/3 z-30 -translate-y-1/2 cursor-pointer" onClick={togglShowePass}></i>:

<i class="fa-solid fa-eye absolute right-3 top-1/3 z-30 -translate-y-1/2 cursor-pointer" onClick={togglShowePass}></i>
}
</div>
{errors?.password && touchedFields?.password && (<p className='text-red-500 mb-3'>{errors?.password?.message}</p>)}

{/* repassword */}
<div  className='relative '>
<input type={HiderePass? "text" :"password"} placeholder="Type your rePassword..." className="input mb-5  w-full border-blue-400 rounded-lg focus: shadow-blue-300  focus:shadow-[0px_0px_6px] focus:outline-0  " id="rePassword" {...register("rePassword")}  />
{HiderePass?
<i class="fa-solid fa-eye-slash absolute right-3 top-1/3 z-30 -translate-y-1/2 cursor-pointer" onClick={togglShowerePass}></i>:

<i class="fa-solid fa-eye absolute right-3 top-1/3 z-30 -translate-y-1/2 cursor-pointer" onClick={togglShowerePass}></i>
}
</div>
{errors?.rePassword && touchedFields?.rePassword && (<p className='text-red-500 mb-3'>{errors?.rePassword?.message}</p>)}

{/* date */}
<input type="date" placeholder="Select Date" className="input mb-5  w-full border-blue-400 rounded-lg focus: shadow-blue-300  focus:shadow-[0px_0px_6px] focus:outline-0  " id="dateOfBirth" {...register("dateOfBirth")}  />
{errors?.dateOfBirth && touchedFields?.dateOfBirth && (<p className='text-red-500 mb-3'>{errors?.dateOfBirth?.message}</p>)}

<div className='mb-7'>
<input type="radio" id='male' name="gender" value="male" className="radio radio-info md:ms-5 ms-2" defaultChecked {...register("gender")}  />
<label htmlFor="male" className='md:ms-3 ms-2'>Male</label>
<input type="radio" name="gender" className="radio radio-info md:ms-5 ms-2" id='female'  value="female"  {...register("gender")} />
<label htmlFor="female" className='md:ms-3 ms-2'>Female</label>
</div>
{errors?.gender && touchedFields?.gender && (<p className='text-red-500 mb-3'>{errors?.gender?.message}</p>)}

<button type='submit' className='btn bg-blue-600 dark:bg-blue-500 rounded-lg w-full text-white '>{isLoading? <i class="fa-duotone fa-solid fa-spinner fa-spin"></i>:'Singup'}</button>
<p className='mt-5'>Already have an account? <button onClick={LoginAccount}  className='text-blue-600 dark:text-blue-500 font-medium'>login</button></p>
</form>

</div>
   </section>
  )
 
}

export default Register