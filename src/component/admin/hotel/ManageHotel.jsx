
export default function(){
    return(
        <>
<>
  <main className="panel-main" id="main">
    <div className="demo-banner">
      Demonstration data. Nothing on this page is saved to a server.
    </div>
    <div className="panel-head">
      <h1>Manage Hotels</h1>
      <div className="head-actions" />
    </div>
    <div className="row g-2 mb-3 toolbar">
      <div className="col-md-4">
        <label className="visually-hidden" htmlFor="srch-hotels">
          Search
        </label>
        <div className="input-group input-group-sm">
          <span className="input-group-text">
            <i className="bi bi-search" />
          </span>
          <input
            type="search"
            className="form-control"
            id="srch-hotels"
            placeholder="Search this table"
            data-table-search="#hotels"
          />
        </div>
      </div>
      <div className="col-auto ms-md-auto">
        <button className="btn btn-primary btn-sm" data-action="add">
          <i className="bi bi-plus-lg" /> Add hotel
        </button>
      </div>
    </div>
    <div className="table-responsive">
      <table
        className="table table-bordered table-hover align-middle data-table"
        id="hotels"
        data-labels='["Hotel name", "City", "Rating (1 to 5)", "Price per night (INR)", "Amenities", "Status"]'
      >
        <thead>
          <tr>
            <th scope="col">Image</th>
            <th scope="col">Hotel</th>
            <th scope="col">City</th>
            <th scope="col">Rating</th>
            <th scope="col">Price per night</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr data-vals='["Hotel Snowpeak Residency", "Manali", 4.3, 3800, "Free Wi-Fi, Parking, Room heater, Restaurant", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>Hotel Snowpeak Residency</td>
            <td>Manali</td>
            <td>4.3</td>
            <td>₹3,800</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Hotel Snowpeak Residency"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Hotel Snowpeak Residency"
              >
                <i className="bi bi-pencil" />
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Hotel Snowpeak Residency"
                title="Delete"
                aria-label="Delete Hotel Snowpeak Residency"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
          <tr data-vals='["The Ridge View Inn", "Shimla", 4.1, 3200, "Free Wi-Fi, Parking, Room heater, Restaurant", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>The Ridge View Inn</td>
            <td>Shimla</td>
            <td>4.1</td>
            <td>₹3,200</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View The Ridge View Inn"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit The Ridge View Inn"
              >
                <i className="bi bi-pencil" />
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="The Ridge View Inn"
                title="Delete"
                aria-label="Delete The Ridge View Inn"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
          <tr data-vals='["Palm Cove Beach Resort", "Goa", 4.5, 6500, "Free Wi-Fi, Swimming pool, Air conditioning, Restaurant, Spa", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>Palm Cove Beach Resort</td>
            <td>Goa</td>
            <td>4.5</td>
            <td>₹6,500</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Palm Cove Beach Resort"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Palm Cove Beach Resort"
              >
                <i className="bi bi-pencil" />
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Palm Cove Beach Resort"
                title="Delete"
                aria-label="Delete Palm Cove Beach Resort"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
          <tr data-vals='["Amber Haveli Heritage Hotel", "Jaipur", 4.4, 5400, "Free Wi-Fi, Swimming pool, Air conditioning, Restaurant, Parking", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeed?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>Amber Haveli Heritage Hotel</td>
            <td>Jaipur</td>
            <td>4.4</td>
            <td>₹5,400</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Amber Haveli Heritage Hotel"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Amber Haveli Heritage Hotel"
              >
                <i className="bi bi-pencil" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Amber Haveli Heritage Hotel"
                title="Delete"
                aria-label="Delete Amber Haveli Heritage Hotel"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
          <tr data-vals='["Backwater Bliss Resort", "Alleppey, Kerala", 4.6, 7800, "Free Wi-Fi, Swimming pool, Air conditioning, Restaurant, Spa", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>Backwater Bliss Resort</td>
            <td>Alleppey, Kerala</td>
            <td>4.6</td>
            <td>₹7,800</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Backwater Bliss Resort"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Backwater Bliss Resort"
              >
                <i className="bi bi-pencil" />
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Backwater Bliss Resort"
                title="Delete"
                aria-label="Delete Backwater Bliss Resort"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
          <tr data-vals='["Ganga Kinare Resort", "Rishikesh", 4.2, 4100, "Free Wi-Fi, Parking, Restaurant, Swimming pool", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>Ganga Kinare Resort</td>
            <td>Rishikesh</td>
            <td>4.2</td>
            <td>₹4,100</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Ganga Kinare Resort"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Ganga Kinare Resort"
              >
                <i className="bi bi-pencil" />
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Ganga Kinare Resort"
                title="Delete"
                aria-label="Delete Ganga Kinare Resort"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
          <tr data-vals='["Harmandir View Hotel", "Amritsar", 4.0, 3000, "Free Wi-Fi, Air conditioning, Restaurant, Parking", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>Harmandir View Hotel</td>
            <td>Amritsar</td>
            <td>4.0</td>
            <td>₹3,000</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Harmandir View Hotel"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Harmandir View Hotel"
              >
                <i className="bi bi-pencil" />
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Harmandir View Hotel"
                title="Delete"
                aria-label="Delete Harmandir View Hotel"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
          <tr data-vals='["Radha Kunj Residency", "Vrindavan", 4.0, 2800, "Free Wi-Fi, Air conditioning, Restaurant, Parking", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>Radha Kunj Residency</td>
            <td>Vrindavan</td>
            <td>4.0</td>
            <td>₹2,800</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Radha Kunj Residency"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Radha Kunj Residency"
              >
                <i className="bi bi-pencil" />
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Radha Kunj Residency"
                title="Delete"
                aria-label="Delete Radha Kunj Residency"
              >
                <i className="bi bi-trash" />
              </button>
            </td>
          </tr>
          <tr data-vals='["Corbett Riverside Lodge", "Ramnagar, Uttarakhand", 4.3, 5800, "Free Wi-Fi, Swimming pool, Restaurant, Parking", "Active"]'>
            <td>
              <img
                src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=120&q=70"
                alt=""
                className="thumb"
                loading="lazy"
              />
            </td>
            <td>Corbett Riverside Lodge</td>
            <td>Ramnagar, Uttarakhand</td>
            <td>4.3</td>
            <td>₹5,800</td>
            <td>
              <span className="badge status status-active">Active</span>
            </td>
            <td className="text-nowrap">
              <button
                className="btn btn-sm btn-outline-secondary"
                data-action="view"
                title="View"
                aria-label="View Corbett Riverside Lodge"
              >
                <i className="bi bi-eye" />
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-primary"
                data-action="edit"
                title="Edit"
                aria-label="Edit Corbett Riverside Lodge"
              >
                <i className="bi bi-pencil" />
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                data-bs-toggle="modal"
                data-bs-target="#deleteModal"
                data-name="Corbett Riverside Lodge"
                title="Delete"
                aria-label="Delete Corbett Riverside Lodge"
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
  <div
    className="modal fade"
    id="formModal"
    tabIndex={-1}
    aria-labelledby="fm-t"
    aria-hidden="true"
    data-single="hotel"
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
              Add hotel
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
                <label className="form-label" htmlFor="m-hname">
                  Hotel name{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="m-hname"
                  name="hname"
                  required=""
                  data-field=""
                />
                <div className="invalid-feedback">
                  Please provide hotel name.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-hcity">
                  City{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="m-hcity"
                  name="hcity"
                  required=""
                  data-field=""
                />
                <div className="invalid-feedback">Please provide city.</div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-hrating">
                  Rating (1 to 5){" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="m-hrating"
                  name="hrating"
                  required=""
                  data-field=""
                />
                <div className="invalid-feedback">
                  Please provide rating (1 to 5).
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-hprice">
                  Price per night (INR){" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="m-hprice"
                  name="hprice"
                  required=""
                  data-field=""
                />
                <div className="invalid-feedback">
                  Please provide price per night (inr).
                </div>
              </div>
              <div className="col-12">
                <label className="form-label" htmlFor="m-hamen">
                  Amenities
                </label>
                <textarea
                  className="form-control"
                  id="m-hamen"
                  name="hamen"
                  rows={3}
                  data-field=""
                  defaultValue={""}
                />
                <div className="invalid-feedback">
                  Please provide amenities.
                </div>
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="m-hstatus">
                  Status{" "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <select
                  className="form-select"
                  id="m-hstatus"
                  name="hstatus"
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
                <label className="form-label" htmlFor="m-himg">
                  Image
                </label>
                <input
                  type="file"
                  className="form-control"
                  id="m-himg"
                  name="himg"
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
              Save hotel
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
            Hotel details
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

</> 
   )
}