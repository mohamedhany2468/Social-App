import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router'
import { authContext } from '../Context/AuthContext'
// import x  from './Navbar.module.css'
function Navbar() {
    const  {token, logOut:contextlogOut , photo} = useContext(authContext)

  const Navigate = useNavigate()

    function logOut(){
contextlogOut()
Navigate("/signin")
    }
  return (
   <>
{token?
   <div className="navbar bg-white dark:shadow-[0px_4px_10px] shadow-lg md:px-16 mx-auto py-3 dark:shadow-blue-300/25 dark:bg-base-100 fixed top-0 left-0 right-0 z-50">
  <div className="flex-1">
    <Link className="btn btn-ghost text-blue-600 font-bold text-2xl  ">Linked posts</Link>
  </div>
  <div className="flex gap-2">
    
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src={photo} />
        </div>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

        <li><Link to={"/profile"}  > <i class="fa-solid fa-circle-user text-black dark:text-white"></i> Profile</Link></li>
        <li><Link to={"/home"}  > <i class="fa-regular fa-house text-black dark:text-white"></i> Home</Link></li>
        <li><Link to={"/changePassword"}  > <i class="fa-solid fa-key text-black dark:text-white"></i>ChangePassword</Link></li>
        <li><button onClick={logOut} > <i class="fa-solid fa-arrow-right-from-bracket text-black dark:text-white"></i> Logout</button></li>
      </ul>
    </div>
  </div>
</div>:null
}

   </>
  )
}

export default Navbar