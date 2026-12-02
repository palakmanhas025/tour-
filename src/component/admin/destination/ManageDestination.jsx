import { allDestination ,deleteDestination } from "../../../services/destinationService";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import AddDestination from "./AddDestination";
import EditDestination from "./EditDestination"
export default function ManageDestination() {

const [destinations, setDestinations] = useState([])

   const [showModal, setShowModal] = useState(false)

   const [showEdit, setShowEdit] = useState(false)
   const [destinationId, setDestinationId] = useState("");

    const getDestinations = async () => {
        try {
            const res = await allDestination({})
            setDestinations(res.data)
        } catch (err) {
            console.log(err)
        }
    }

   const handleEdit = (id) => {
    setDestinationId(id);
    setShowEdit(true);
      };


   const handleDelete = async (id) => {

    const result = await Swal.fire({
        title: "Are you sure?",
        text: "This destination will be moved to deleted records!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"
    });

    if (result.isConfirmed) {
        try {

            await deleteDestination({ _id: id });

            await Swal.fire({
                title: "Deleted!",
                text: "Destination deleted successfully.",
                icon: "success",
                timer: 2000,
                showConfirmButton: false
            });

            getDestinations();

        } catch (error) {

            Swal.fire({
                title: "Error!",
                text: error.response?.data?.message || "Unable to delete destination.",
                icon: "error"
            });

        }
    }
};

    useEffect(() => {
        getDestinations();
    }, [])

    return (
        <>
        <div className="panel-content">
  
  <main className="panel-main" id="main">
    
    <div className="panel-head">
      <h1>Manage Destinations</h1>
      <div className="head-actions" />
    </div>
    <div className="row g-2 mb-3 toolbar">
      <div className="col-md-4">
        <label className="visually-hidden" htmlFor="srch-dest">
          Search
        </label>
        <div className="input-group input-group-sm">
          <span className="input-group-text">
            <i className="bi bi-search" />
          </span>
          <input
            type="search"
            className="form-control"
            id="srch-dest"
            placeholder="Search this table"
            data-table-search="#dest"
          />
        </div>
      </div>
      <div className="col-6 col-md-3">
        <label className="visually-hidden" htmlFor="flt-dest">
          Category
        </label>
        <select
          className="form-select form-select-sm"
          id="flt-dest"
          data-table-filter="#dest"
          data-col={3}
        >
          <option value="">Category: all</option>
          <option>Adventure</option>
          <option>Honeymoon</option>
          <option>Family</option>
          <option>Religious</option>
          <option>Wildlife</option>
          <option>Beach</option>
          <option>Hill Station</option>
        </select>
      </div>
      <div className="col-auto ms-md-auto">
        <button className="btn btn-primary btn-sm" onClick={()=>setShowModal(true)}>
          <i className="bi bi-plus-lg" /> Add destination
        </button>
      </div>
    </div>
    <div className="table-responsive">
      <table
        className="table table-bordered table-hover align-middle data-table"
        id="dest"
        data-labels='["Destination name", "State", "Category", "Best time to visit", "Short description", "Status"]'
      >
        <thead>
  <tr>
    <th>Image</th>
    <th>Destination</th>
    <th>State</th>
    <th>Category</th>
    <th>Best Time</th>
    <th>Status</th>
    <th>Actions</th>
  </tr>
</thead>

        {/* <thead>
          <tr>
            <th scope="col">Image</th>
            <th scope="col">Destination</th>
            <th scope="col">State</th>
            <th scope="col">Category</th>
            <th scope="col">Best time</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead> */}


<tbody>
  {destinations.map((destination) => (
    <tr key={destination._id}>
      <td>
        {destination.image ? (
          <img
            src={destination.image}
            alt={destination.name}
            width="70"
            height="50"
            style={{ objectFit: "cover" }}
          />
        ) : (
          "No image"
        )}
      </td>

      <td>{destination.name}</td>
      <td>{destination.state}</td>
      <td>{destination.category}</td>
      <td>{destination.besttimetovisit}</td>

      <td>
        <span
          className={`badge ${
            destination.status
              ? "status-active"
              : "status-inactive"
          }`}
        >
          {destination.status ? "Active" : "Inactive"}
        </span>
      </td>

      <td className="text-nowrap">
        {/* View Button */}
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          title="View"
          onClick={() => setSelectedId(destination._id)}
        >
          <i className="bi bi-eye" />
        </button>{" "}

        {/* Edit Button */}
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          title="Edit"
          onClick={() => handleEdit(destination._id)}
        >
          <i className="bi bi-pencil" />
        </button>{" "}

        {/* Delete Button */}
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          title="Delete"
          onClick={() => handleDelete(destination._id)}
        >
          <i className="bi bi-trash" />
        </button>
      </td>
    </tr>
  ))}
</tbody>



        {/* <tbody>

       {destinations.map((destination) =>(

        <tr key={destination._id}>
        <td>

            <td>{destination.image}</td>
            <td>{destination.destination}</td>
            <td>{destination.state}</td>
            <td>{destination.category}</td>
            <td>{destination.besttimetovisit}</td>

       <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Manali"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Manali"
              >
                <i className="bi bi-pencil" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Manali"
                title="Delete"
                aria-label="Delete Manali"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
       ))}
             
      
        </tbody> */}
      </table>
    </div>
    <nav
      className="d-flex justify-content-between align-items-center flex-wrap gap-2"
      aria-label="Table pages"
    >
      <span className="small text-muted">Showing 1 to 9 of 9 records</span>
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
    data-single="destination"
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
              Add destination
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
                <select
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
                </select>
                <div className="invalid-feedback">Please provide category.</div>
              </div>
              <div className="col-md-6">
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
                />
                <div className="invalid-feedback">
                  Please provide best time to visit.
                </div>
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="m-ddesc">
                  Short description
                </label>
                <textarea
                  className="form-control"
                  id="m-ddesc"
                  name="ddesc"
                  rows={3}
                  data-field=""
                  defaultValue={""}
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
                <select
                  className="form-select"
                  id="m-dstatus"
                  name="dstatus"
                  required=""
                  data-field=""
                >
                  <option value="">Select</option>
                  <option>Active</option>
                  <option>Inactive</option>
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
                  name="dimg"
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
  <div
    className="modal fade"
    id="viewModal"
    tabIndex={-1}
    aria-labelledby="vm-t"
    aria-hidden="true"
  >
    <div className="modal-dialog">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title h5" id="vm-t">
            Destination details
          </h2>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body">
          <dl className="facts wide" data-view-list="" />
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline-secondary" data-bs-dismiss="modal">
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</>

   <AddDestination 

show={showModal}
onClose={()=> setShowModal(false)}
onSuccess= {getDestinations}

></AddDestination>

<EditDestination
    show={showEdit}
    destinationId={destinationId}
    onClose={() => setShowEdit(false)}
    onSuccess={getDestinations}
/>
        </>
    )
}