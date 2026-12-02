import { useState } from "react"
import { addCategory } from "../../../services/categoryService"
import { useNavigate } from "react-router-dom"
import toast from 'react-hot-toast'
export default function AddCategory({show, onClose, onSuccess}) {

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [image, setImage] = useState('')


    const handleCategoryAdd = async(e) => {
        e.preventDefault()

        try {

            let formData = new FormData();

            formData.append("name", name)
            formData.append("description", description)
            formData.append("image", image)

            const res = await addCategory(formData)

            if(res.success){
                // alert("Category Added")
                toast.success("Category Added")
                onClose()
                onSuccess()
            }else{
                // alert("Something went wrong")
                toast.error("Something went wrong")
            }

        } catch (err) {
            console.log(err)
        }

    }

    if(!show) return null

    return (

      <div
  className="modal fade show d-block"
 
  tabIndex={-1}

>
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="staticBackdropLabel">
          Add Category
        </h1>
        <button
          type="button"
          className="btn-close"
          onClick={onClose}
        />
      </div>
      <form
          className="needs-validation"
          onSubmit={handleCategoryAdd}
        >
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
                  onChange={(e)=>{setName(e.target.value)}}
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
                   onChange={(e)=>{setDescription(e.target.value)}}
                />
                <div className="invalid-feedback">
                  Please provide description.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-cdesc">
                  Image{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="m-cdesc"
                  name="cdesc"
                  required=""
                  data-field=""
                   onChange={(e)=>{setImage(e.target.files[0])}}
                />
                <div className="invalid-feedback">
                  Please provide Image.
                </div>
              </div>
            </div>

      </div>
      <div className="modal-footer">
       <button
              type="button"
              className="btn btn-outline-secondary"
              data-bs-dismiss="modal"
              onClick={onClose}
            >
              Cancel
            </button>
            <button className="btn btn-primary" type="submit">
              Create category
            </button>
      </div>
      </form>
    </div>
  </div>
</div>
  
   )

  }

  {/* <div
    className="modal fade"
    tabIndex={-1}
    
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
  </div> */}
         



 