import {Outlet} from 'react-router-dom'
 import AdminHeader from './AdminHeader'
// import AdminFooter from './AdminFooter'
import AdminSidebar from './AdminSidebar'

export default function AdminLayout() {
    return(
    <>
    <div className="panel panel-admin">

     
   <div className="panel-shell">
            <AdminSidebar></AdminSidebar>

     <div className="panel-content">

             <AdminHeader></AdminHeader> 

            <Outlet></Outlet>

          {/* <AdminFooter></AdminFooter> */}

     </div>
     </div>
     </div>
    </>
  )
  }