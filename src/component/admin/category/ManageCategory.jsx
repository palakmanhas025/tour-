import { Link } from "react-router-dom";
import { allCategory , deleteCategory } from "../../../services/categoryService";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import AddCategory from './AddCategory';
import EditCategory from './EditCategory';
import ViewCategory from './ViewCategory';

export default function ManageCategory() {

   const [categories, setCategories] = useState([])

   const [showModal, setShowModal] = useState(false)

   const [editShow, setEditShow] = useState(false);
   const [editId, setEditId] = useState("");
   
    const [showView, setShowView] = useState(false);
   const [categoryId, setCategoryId] = useState("");

    const [selectedId, setSelectedId]=useState("")
    
     const nav = useNavigate();

    const getCategories = async () => {
        try {
            const res = await allCategory({})
            setCategories(res.data)
        } catch (err) {
            console.log(err)
        }
    }


    const handleDelete = async (id) => {

    const result = await Swal.fire({
        title: "Are you sure?",
        text: "This category will be moved to deleted records!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"
    });

    if (result.isConfirmed) {
        try {

            await deleteCategory({ _id: id });

            await Swal.fire({
                title: "Deleted!",
                text: "Category deleted successfully.",
                icon: "success",
                timer: 2000,
                showConfirmButton: false
            });

            getCategories();

        } catch (error) {

            Swal.fire({
                title: "Error!",
                text: error.response?.data?.message || "Unable to delete category.",
                icon: "error"
            });

        }
    }
};
 

    useEffect(() => {
        getCategories();
    }, [])


    return(
    <>
     <div className="panel-content">

  <main className="panel-main" id="main">
  
    <div className="panel-head">
      <h1>Manage Categories</h1>
      <div className="head-actions" />
    </div>
    <div className="row g-2 mb-3 toolbar">
      <div className="col-md-4">
        <label className="visually-hidden" htmlFor="srch-categories">
          Search
        </label>
        <div className="input-group input-group-sm">
          <span className="input-group-text">
            <i className="bi bi-search" />
          </span>
          <input
            type="search"
            className="form-control"
            id="srch-categories"
            placeholder="Search this table"
            data-table-search="#categories"
          />
        </div>
      </div>
      <div className="col-6 col-md-3">
        <label className="visually-hidden" htmlFor="flt-categories">
          Status
        </label>
        <select
          className="form-select form-select-sm"
          id="flt-categories"
          data-table-filter="#categories"
          data-col={2}
        >
          <option value="">Status: all</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>
      <div className="col-auto ms-md-auto">
        <button className="btn btn-primary btn-sm" onClick={()=>setShowModal(true)}>
          <i className="bi bi-plus-lg" /> Add category
        </button>
      </div>
    </div>
    <div className="table-responsive">
      <table
        className="table table-bordered table-hover align-middle data-table"
        id="categories"
        data-labels='["Category name", "Description", "Status"]'
      >
        <thead>
          <tr>
            <th scope="col">Image</th>
            <th scope="col">Category</th>
            <th scope="col">Description</th>
            <th scope="col">Destination</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>

        {  categories.map((category ,index)=>(

             <tr key={category._id}>
         
           {/* Category Image */}
      <td>
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
            style={{
              width: "65px",
              height: "50px",
              objectFit: "cover",
              borderRadius: "5px"
            }}
          />
        ) : (
          <span className="text-muted">No Image</span>
        )}
      </td>
             
            <td>{category.name}</td>
            <td>{category.description}</td>

             

            <td>1</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                  className="btn btn-info btn-sm"
                  onClick={() => {
                  setCategoryId(category._id);
                  setShowView(true);
                }}
                 >
               View
                 </button>
            
             <button
               className="btn btn-outline-primary btn-sm"
               title="Edit"
               onClick={() => {
              setEditId(category._id);
              setEditShow(true);
               }}
                >
            <i className="bi bi-pencil"></i>
              </button>
              {/* <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Adventure"
                onClick={()=>{
                  setSelectedId(category._id);
                  setShowEditModal(true);
                }}
              >
                <i className="bi bi-pencil" />

              </button>{" "} */}
   
           <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                title="Delete"
               onClick={() => handleDelete(category._id)}
                 >
               <i className="bi bi-trash"></i>
                </button>
 
            </td>
          </tr>
          
          ))
        }
        </tbody>
      </table>
    </div>
    <nav
      className="d-flex justify-content-between align-items-center flex-wrap gap-2"
      aria-label="Table pages"
    >
      <span className="small text-muted">Showing 1 to 7 of 7 records</span>
      <ul className="pagination pagination-sm mb-0">
        <li className="page-item disabled">
          <span className="page-link">Previous</span>
        </li>
        <li className="page-item active">
          <span className="page-link">1</span>
        </li>
        <li className="page-item">
          <button
            className="page-link"
            type="button"
            data-demo-alert="Demonstration only: pagination needs the backend."
          >
            2
          </button>
        </li>
        <li className="page-item">
          <button
            className="page-link"
            type="button"
            data-demo-alert="Demonstration only: pagination needs the backend."
          >
            3
          </button>
        </li>
        <li className="page-item">
          <button
            className="page-link"
            type="button"
            data-demo-alert="Demonstration only: pagination needs the backend."
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  </main>
  </div>


    <>
  <div
    className="modal fade"
    id="formModal"
    tabIndex={-1}
    aria-labelledby="fm-t"
    aria-hidden="true"
    data-single="category"
  >
    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <form
          className="needs-validation"
          noValidate=""
          data-demo-msg="Form checked. Changes are not saved in this demonstration."
        >
          <div className="modal-header">
            <h2 className="modal-title h5" id="fm-t">
              Add category
            </h2>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-cname">
                  Category name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="m-cname"
                  name="cname"
                  required=""
                  data-field=""
                />
                <div className="invalid-feedback">
                  Please provide category name.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-cdesc">
                  Description{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="m-cdesc"
                  name="cdesc"
                  required=""
                  data-field=""
                />
                <div className="invalid-feedback">
                  Please provide description.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-cstatus">
                  Status{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  className="form-select"
                  id="m-cstatus"
                  name="cstatus"
                  required=""
                  data-field=""
                >
                  <option value="">Select</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
                <div className="invalid-feedback">Please provide status.</div>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button
            
              type="button"
              className="btn btn-outline-secondary"
              data-bs-dismiss="modal"
            >
              Cancel
            </button>
            <button className="btn btn-primary" type="submit">
              Save category
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

</>



<AddCategory 

show={showModal}
onClose={()=> setShowModal(false)}
onSuccess= {getCategories}

></AddCategory>


<EditCategory
    show={editShow}
    onClose={() => setEditShow(false)}
    onSuccess={getCategories}
    categoryId={editId}
/>

{/* <EditCategory 

show={showEditModal}
onClose={()=> setShowEditModal(false)}
onSuccess= {getCategories}
categoryId={selectedId}
></EditCategory> */}

<ViewCategory
    show={showView}
    onClose={() => setShowView(false)}
    categoryId={categoryId}
/>
    </>
    )
}