import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layer from './Components/Layer/Layer';
import Home from './Components/Home/Home';
import { Toaster } from 'react-hot-toast';
import "./../node_modules/@fortawesome/fontawesome-free/css/all.min.css"
import Register from './Components/Register/Register';
import Singin from './Components/Singin/Singin';
import AuthContextProvider from './Components/Context/AuthContext';
import ProdectedRoute from './Components/ProdectedRoute/ProdectedRoute';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Profile from './Components/Profile/Profile';
import PostsDateils from './Components/PostsDateils/PostsDateils';
import ChangePassword from './Components/ChangePassword/ChangePassword';

// import AuthContextProfileProvider from './Components/Context/AuthContextProfile';

const App = () => {



const client = new  QueryClient()


const router = createBrowserRouter([
  {path:"" , element: <Layer/>,  children:[
    {index:true , element: <ProdectedRoute><Home/></ProdectedRoute> },
    {path:"home" , element:<ProdectedRoute><Home/></ProdectedRoute> },
    {path:"profile" , element:<ProdectedRoute> <Profile/></ProdectedRoute> },
    {path:"postsDateils/:id" , element:<ProdectedRoute><PostsDateils/></ProdectedRoute> },
    {path:"changePassword" , element:<ProdectedRoute><ChangePassword/></ProdectedRoute> },

    {path:"signin" , element: <Singin/>},
    {path:"register" , element:<Register/>}
  ]}
])




  return (
      <QueryClientProvider client={client} >
    <AuthContextProvider>
 


   
  
    <Toaster/>
 <RouterProvider router={router}/>
  
    </AuthContextProvider>
      </QueryClientProvider>
  )
}

export default App