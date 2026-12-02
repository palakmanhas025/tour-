import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {Toaster} from 'react-hot-toast'
import AdminLayout from './component/admin/layout/AdminLayout'
import Login from './component/auth/Login'
import AdminDashboard from './component/admin/dashboard/AdminDashboard'

import ManageCategory from './component/admin/category/ManageCategory'
import AddCategory from './component/admin/category/AddCategory'
import EditCategory from './component/admin/category/EditCategory'


import ManageDestination from './component/admin/destination/ManageDestination'
import AddDestination from './component/admin/destination/AddDestination'
import EditDestination from './component/admin/destination/EditDestination'


import ManageTourPackage from './component/admin/tourpackage/ManageTourPackage'

import ManageTransport from './component/admin/transport/ManageTransport'

import ManageTourist from './component/admin/tourist/ManageTourist'

import ManageStaff from './component/admin/staff/ManageStaff'
function App() {


  return (
    <>
   <BrowserRouter>
   <Routes>

  <Route path='/login' element={<Login/>}></Route>
  
   <Route path='/' element={<AdminLayout/>}>

    <Route path='/' element={<AdminDashboard/>}></Route>

    {/* Category Path */}

    <Route path='/categories' element={<ManageCategory/>}></Route> 
     <Route path='/category/add' element={<AddCategory/>}></Route> 
     <Route path='/category/update/:_id' element={<EditCategory/>}></Route>
    {/* <Route path='/category/deleteCate/._id' element={<DeleteCategory/>}></Route> */}
   

       {/* Destination Path */}
    <Route path='/destinations' element={<ManageDestination/>}></Route> 
     <Route path='/destination/add' element={<AddDestination/>}></Route> 
     <Route path='/destination/update/:_id' element={<EditDestination/>}></Route>

     {/* Hotel Path  */}
  


     {/* Package Path */}    
     <Route path='/packages' element={<ManageTourPackage/>}></Route> 


     {/* Tran-sport Path */}
    <Route path='/transports' element={<ManageTransport/>}></Route> 


    {/* Tourist Path */}
      <Route path='/tourists' element={<ManageTourist/>}></Route> 

    {/* Staff Path */}
      <Route path='/staff' element={<ManageStaff/>}></Route> 

   </Route>

   </Routes>
   </BrowserRouter>

  <Toaster></Toaster>
    </>
  )
}
export default App
