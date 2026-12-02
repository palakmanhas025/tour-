export default function ManageTourPackage(){
    return(
        <>
        <div className="panel-content">
  
  <main className="panel-main" id="main">
   
    <div className="panel-head">
      <h1>Manage Tour Packages</h1>
      <div className="head-actions" />
    </div>
    <div className="row g-2 mb-3 toolbar">
      <div className="col-md-4">
        <label className="visually-hidden" htmlFor="srch-pkg">
          Search
        </label>
        <div className="input-group input-group-sm">
          <span className="input-group-text">
            <i className="bi bi-search" />
          </span>
          <input
            type="search"
            className="form-control"
            id="srch-pkg"
            placeholder="Search this table"
            data-table-search="#pkg"
          />
        </div>
      </div>
      <div className="col-6 col-md-3">
        <label className="visually-hidden" htmlFor="flt-pkg">
          Category
        </label>
        <select
          className="form-select form-select-sm"
          id="flt-pkg"
          data-table-filter="#pkg"
          data-col={5}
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
        <button className="btn btn-primary btn-sm" data-action="add">
          <i className="bi bi-plus-lg" /> Add package
        </button>
      </div>
    </div>
    <div className="table-responsive">
      <table
        className="table table-bordered table-hover align-middle data-table"
        id="pkg"
        data-labels='["Package name", "Destination", "Duration (days)", "Price per person (INR)", "Category", "Short description", "Status"]'
      >
        <thead>
          <tr>
            <th scope="col">Image</th>
            <th scope="col">Package</th>
            <th scope="col">Destination</th>
            <th scope="col">Duration</th>
            <th scope="col">Price</th>
            <th scope="col">Category</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr data-vals='["Manali Snow and Adventure Escape", "Manali", "5", 18500, "Adventure", "Solang Valley activities, Rohtang Pass visit (subject to permit) and Old Manali evenings.", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>Manali Snow and Adventure Escape</td>
            <td>Manali</td>
            <td>5D / 4N</td>
            <td>₹18,500</td>
            <td>Adventure</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Manali Snow and Adventure Escape"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Manali Snow and Adventure Escape"
              >
                <i className="bi bi-pencil" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Manali Snow and Adventure Escape"
                title="Delete"
                aria-label="Delete Manali Snow and Adventure Escape"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
          
       
        </tbody>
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
    data-single="package"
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
              Add package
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
                <label className="form-label" htmlFor="m-pname">
                  Package name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="m-pname"
                  name="pname"
                  required=""
                  data-field=""
                />
                <div className="invalid-feedback">
                  Please provide package name.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-pdest">
                  Destination{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  className="form-select"
                  id="m-pdest"
                  name="pdest"
                  required=""
                  data-field=""
                >
                  <option value="">Select</option>
                  <option>Manali</option>
                  <option>Shimla</option>
                  <option>Goa</option>
                  <option>Jaipur</option>
                  <option>Kerala</option>
                  <option>Vrindavan</option>
                  <option>Amritsar</option>
                  <option>Rishikesh</option>
                  <option>Jim Corbett</option>
                </select>
                <div className="invalid-feedback">
                  Please provide destination.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-pdays">
                  Duration (days){" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="m-pdays"
                  name="pdays"
                  required=""
                  data-field=""
                />
                <div className="invalid-feedback">
                  Please provide duration (days).
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-pprice">
                  Price per person (INR){" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="m-pprice"
                  name="pprice"
                  required=""
                  data-field=""
                />
                <div className="invalid-feedback">
                  Please provide price per person (inr).
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-pcat">
                  Category{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  className="form-select"
                  id="m-pcat"
                  name="pcat"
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
              <div className="col-12">
                <label className="form-label" htmlFor="m-pdesc">
                  Short description
                </label>
                <textarea
                  className="form-control"
                  id="m-pdesc"
                  name="pdesc"
                  rows={3}
                  data-field=""
                  defaultValue={""}
                />
                <div className="invalid-feedback">
                  Please provide short description.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-pstatus">
                  Status{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  className="form-select"
                  id="m-pstatus"
                  name="pstatus"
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
                <label className="form-label" htmlFor="m-pimg">
                  Image
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="m-pimg"
                  name="pimg"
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
              Save package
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
            Package details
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
  <div
    className="modal fade"
    id="deleteModal"
    tabIndex={-1}
    aria-labelledby="dm-t"
    aria-hidden="true"
  >
    <div className="modal-dialog">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title h5" id="dm-t">
            Delete record?
          </h2>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body">
          You are about to delete{" "}
          <strong data-delete-name="">this record</strong>. In a live system
          this cannot be undone. Here the row is only removed from this page
          until you reload.
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline-secondary" data-bs-dismiss="modal">
            Keep
          </button>
          <button
            className="btn btn-danger"
            data-bs-dismiss="modal"
            data-delete-confirm=""
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</>

        </>
    )
}