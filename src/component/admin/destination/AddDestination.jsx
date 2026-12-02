import { useState } from "react"
import { addDestination } from "../../../services/destinationService"
import { useNavigate } from "react-router-dom"
import toast from 'react-hot-toast'
export default function AddDestination({show, onClose, onSuccess}) {

    const [name, setName] = useState('')
    const [destination, setDestination] = useState('')
    const [image, setImage] = useState('')
    const [state, setState] = useState('')
    const [besttimetovisit, setBesttimetovisit] = useState('')
    const [category, setCategory] = useState('')
    const [description, setDescription] = useState('')
    const [status, setStatus] = useState(true)

    // const handleDestinationAdd = async(e) => {
    //     e.preventDefault()

    //     try {

    //         let formData = new FormData();

    //         formData.append("name", name)
    //         formData.append("destination",destination )
    //         formData.append("image", image)
    //         formData.append("state", state)
    //          formData.append("besttimetovisit", besttimetovisit)
             
    //         const res = await addDestination(formData)

    //         if(res.success){
    //             // alert("Destination Added")
    //             toast.success("Destination Added")
    //             onClose()
    //             onSuccess()
    //         }else{
    //             // alert("Something went wrong")
    //             toast.error("Something went wrong")
    //         }

    //     } catch (err) {
    //         console.log(err)
    //     }

    // }

  const handleDestinationAdd = async (e) => {
    e.preventDefault();

    try {
        const formData = new FormData();

        formData.append("name", name);
        formData.append("state", state);
        formData.append("category", category);
        formData.append("besttimetovisit", besttimetovisit);
        formData.append("description", description);
        formData.append("image", image);
        formData.append("status", String(status));

        const res = await addDestination(formData);

        console.log("API RESPONSE:", res);

        if (res.data?.success || res.success) {
            toast.success("Destination Added Successfully");

            onClose();
            onSuccess();
        } else {
            toast.error(res.data?.message || res.message || "Destination not added");
        }

    } catch (err) {
        console.log("ADD DESTINATION ERROR:", err.response?.data || err);
        toast.error(err.response?.data?.message || "Something went wrong");
    }
};

    if(!show) return null

    return (
 <>
 {/* <div
    className="modal fade"
    id="formModal"
    tabIndex={-1}
    aria-labelledby="fm-t"
    aria-hidden="true"
    data-single="destination"
  > */}
<div
    className="modal show d-block"
    tabIndex={-1}
    role="dialog"
    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
>

    <div className="modal-dialog modal-lg">
      <div className="modal-content">
        <form
          className="needs-validation"
          noValidate=""
          data-demo-msg="Form checked. Changes are not saved in this demonstration."
          onSubmit={handleDestinationAdd}
        >
          <div className="modal-header">
            <h2 className="modal-title h5" id="fm-t">
              Add destination
            </h2>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              onClick={onClose}
            />
       
          </div>
          <div className="modal-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-dname">
                  Destination name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="m-dname"
                  name="dname"
                  required=""
                  data-field=""
                  onChange={(e)=>{setName(e.target.value)}}
                />
                <div className="invalid-feedback">
                  Please provide destination name.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-dstate">
                  State{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="m-dstate"
                  name="dstate"
                  required=""
                  data-field=""
                   onChange={(e)=>{setState(e.target.value)}}
                />
                <div className="invalid-feedback">Please provide state.</div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-dcat">
                  Category{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                {/* <select
                  className="form-select"
                  id="m-dcat"
                  name="dcat"
                  required=""
                  data-field=""
                >
                  <option value="">Select</option>
                  <option>Adventure</option>
                  <option>Honeymoon</option>
                  <option>Family</option>
                  <option>Religious</option>
                  <option>Wildlife</option>
                  <option>Beach</option>
                  <option>Hill Station</option>
                </select> */}

                <select
    className="form-select"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    required
>
    <option value="">Select</option>
    <option value="Adventure">Adventure</option>
    <option value="Honeymoon">Honeymoon</option>
    <option value="Family">Family</option>
    <option value="Religious">Religious</option>
    <option value="Wildlife">Wildlife</option>
    <option value="Beach">Beach</option>
    <option value="Hill Station">Hill Station</option>
</select>

                <div className="invalid-feedback">Please provide category.</div>
              </div>
             
<div className="col-md-6">
    <label className="form-label" htmlFor="m-dbest">
        Best time to visit{" "}
        <span className="req" aria-hidden="true">*</span>
    </label>

    <input
        type="text"
        className="form-control"
        id="m-dbest"
        name="besttimetovisit"
        value={besttimetovisit}
        required
        placeholder="e.g. October to March"
        onChange={(e) => setBesttimetovisit(e.target.value)}
    />

    <div className="invalid-feedback">
        Please provide best time to visit.
    </div>
</div>


              {/* <div className="col-md-6">
                <label className="form-label" htmlFor="m-dbest">
                  Best time to visit{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="m-dbest"
                  name="dbest"
                  required=""
                  data-field=""
                   onChange={(e)=>{setBesttimetovisit(e.target.value)}}
                />
                <div className="invalid-feedback">
                  Please provide best time to visit.
                </div>
              </div> */}
              <div className="col-12">
                <label className="form-label" htmlFor="m-ddesc">
                  Short description
                </label>
                {/* <textarea
                  className="form-control"
                  id="m-ddesc"
                  name="ddesc"
                  rows={3}
                  data-field=""
                  defaultValue={""}
                /> */}

                <textarea
    className="form-control"
    rows={3}
    onChange={(e) => setDescription(e.target.value)}
/>

                <div className="invalid-feedback">
                  Please provide short description.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-dstatus">
                  Status{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                {/* <select
                  className="form-select"
                  id="m-dstatus"
                  name="dstatus"
                  required=""
                  data-field=""
                >
                  <option value="">Select</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select> */}

                <select
    className="form-select"
    value={status}
    onChange={(e) => setStatus(e.target.value === "true")}
>
    <option value="true">Active</option>
    <option value="false">Inactive</option>
</select>
                <div className="invalid-feedback">Please provide status.</div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-dimg">
                  Image
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="m-dimg"
                  name="image"
                  onChange={(e)=>{setImage(e.target.files[0])}}
                />
                <div className="invalid-feedback">Please provide image.</div>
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
              Save destination
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
        </>
    )
}



 