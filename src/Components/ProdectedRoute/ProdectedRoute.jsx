// import React, { useContext } from 'react'
// import { authContext } from '../Context/AuthContext'
import { Navigate } from 'react-router'

function ProdectedRoute({children}) {
//  const  {token} = useContext(authContext)
    if (localStorage.getItem("token") == null) {
        return <Navigate to={"/signin"}/>
    }
  return (
    <>{children}</>
  )
}

export default ProdectedRoute