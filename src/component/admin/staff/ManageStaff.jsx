export default function ManageStaff(){
    return(
        <>
<main className="panel-main" id="main">
  
  <div className="panel-head">
    <h1>Manage Staff</h1>
    <div className="head-actions" />
  </div>
  <div className="row g-2 mb-3 toolbar">
    <div className="col-md-4">
      <label className="visually-hidden" htmlFor="srch-staff">
        Search
      </label>
      <div className="input-group input-group-sm">
        <span className="input-group-text">
          <i className="bi bi-search" />
        </span>
        <input
          type="search"
          className="form-control"
          id="srch-staff"
          placeholder="Search this table"
          data-table-search="#staff"
        />
      </div>
    </div>
    <div className="col-6 col-md-3">
      <label className="visually-hidden" htmlFor="flt-staff">
        Status
      </label>
      <select
        className="form-select form-select-sm"
        id="flt-staff"
        data-table-filter="#staff"
        data-col={5}
      >
        <option value="">Status: all</option>
        <option>Active</option>
        <option>Inactive</option>
      </select>
    </div>
    <div className="col-auto ms-md-auto">
      <button className="btn btn-primary btn-sm" data-action="add">
        <i className="bi bi-plus-lg" /> Add staff member
      </button>
    </div>
  </div>
  <div className="table-responsive">
    <table
      className="table table-bordered table-hover align-middle data-table"
      id="staff"
      data-labels='["Full name", "Work email", "Phone", "Role", "Joining date", "Status"]'
    >
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Email</th>
          <th scope="col">Phone</th>
          <th scope="col">Role</th>
          <th scope="col">Joined</th>
          <th scope="col">Status</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr data-vals='["Meera Kapoor", "meera.kapoor@safarnama.example", "+91 98111 20001", "Booking Executive", "05 Jan 2025", "Active"]'>
          <td>Meera Kapoor</td>
          <td>meera.kapoor@safarnama.example</td>
          <td>+91 98111 20001</td>
          <td>Booking Executive</td>
          <td>05 Jan 2025</td>
          <td>
            <span className="badge status status-active">Active</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Meera Kapoor"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Meera Kapoor"
            >
              <i className="bi bi-pencil" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Meera Kapoor"
              title="Delete"
              aria-label="Delete Meera Kapoor"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Harpreet Singh", "harpreet.singh@safarnama.example", "+91 98111 20002", "Operations Executive", "18 Mar 2025", "Active"]'>
          <td>Harpreet Singh</td>
          <td>harpreet.singh@safarnama.example</td>
          <td>+91 98111 20002</td>
          <td>Operations Executive</td>
          <td>18 Mar 2025</td>
          <td>
            <span className="badge status status-active">Active</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Harpreet Singh"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Harpreet Singh"
            >
              <i className="bi bi-pencil" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Harpreet Singh"
              title="Delete"
              aria-label="Delete Harpreet Singh"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Deepa Iyer", "deepa.iyer@safarnama.example", "+91 98111 20003", "Support Executive", "02 Jun 2025", "Active"]'>
          <td>Deepa Iyer</td>
          <td>deepa.iyer@safarnama.example</td>
          <td>+91 98111 20003</td>
          <td>Support Executive</td>
          <td>02 Jun 2025</td>
          <td>
            <span className="badge status status-active">Active</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Deepa Iyer"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Deepa Iyer"
            >
              <i className="bi bi-pencil" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Deepa Iyer"
              title="Delete"
              aria-label="Delete Deepa Iyer"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Vikram Rathore", "vikram.rathore@safarnama.example", "+91 98111 20004", "Booking Executive", "11 Sep 2025", "Inactive"]'>
          <td>Vikram Rathore</td>
          <td>vikram.rathore@safarnama.example</td>
          <td>+91 98111 20004</td>
          <td>Booking Executive</td>
          <td>11 Sep 2025</td>
          <td>
            <span className="badge status status-inactive">Inactive</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Vikram Rathore"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Vikram Rathore"
            >
              <i className="bi bi-pencil" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Vikram Rathore"
              title="Delete"
              aria-label="Delete Vikram Rathore"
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
    <span className="small text-muted">Showing 1 to 4 of 4 records</span>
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

        </>
    )
}