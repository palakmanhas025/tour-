export default function ManageTourist(){
    return(
        <>
<main className="panel-main" id="main">
  
  <div className="panel-head">
    <h1>Manage Tourists</h1>
    <div className="head-actions" />
  </div>
  <div className="row g-2 mb-3 toolbar">
    <div className="col-md-4">
      <label className="visually-hidden" htmlFor="srch-tourists">
        Search
      </label>
      <div className="input-group input-group-sm">
        <span className="input-group-text">
          <i className="bi bi-search" />
        </span>
        <input
          type="search"
          className="form-control"
          id="srch-tourists"
          placeholder="Search this table"
          data-table-search="#tourists"
        />
      </div>
    </div>
    <div className="col-auto ms-md-auto" />
  </div>
  <div className="table-responsive">
    <table
      className="table table-bordered table-hover align-middle data-table"
      id="tourists"
      data-labels='["Name", "Email", "Phone", "City", "Registered", "Bookings"]'
    >
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Email</th>
          <th scope="col">Phone</th>
          <th scope="col">City</th>
          <th scope="col">Registered</th>
          <th scope="col">Bookings</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr data-vals='["Aarav Mehta", "aarav.mehta@example.com", "+91 98765 43210", "Delhi", "14 Mar 2026", 6]'>
          <td>Aarav Mehta</td>
          <td>aarav.mehta@example.com</td>
          <td>+91 98765 43210</td>
          <td>Delhi</td>
          <td>14 Mar 2026</td>
          <td>6</td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Aarav Mehta"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Aarav Mehta"
              title="Delete"
              aria-label="Delete Aarav Mehta"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Priya Nair", "priya.nair@example.com", "+91 98450 11223", "Kochi", "02 Apr 2026", 3]'>
          <td>Priya Nair</td>
          <td>priya.nair@example.com</td>
          <td>+91 98450 11223</td>
          <td>Kochi</td>
          <td>02 Apr 2026</td>
          <td>3</td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Priya Nair"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Priya Nair"
              title="Delete"
              aria-label="Delete Priya Nair"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Rohan Gupta", "rohan.gupta@example.com", "+91 99110 55678", "Gurugram", "19 Apr 2026", 2]'>
          <td>Rohan Gupta</td>
          <td>rohan.gupta@example.com</td>
          <td>+91 99110 55678</td>
          <td>Gurugram</td>
          <td>19 Apr 2026</td>
          <td>2</td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Rohan Gupta"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Rohan Gupta"
              title="Delete"
              aria-label="Delete Rohan Gupta"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Simran Kaur", "simran.kaur@example.com", "+91 98140 90876", "Amritsar", "07 May 2026", 4]'>
          <td>Simran Kaur</td>
          <td>simran.kaur@example.com</td>
          <td>+91 98140 90876</td>
          <td>Amritsar</td>
          <td>07 May 2026</td>
          <td>4</td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Simran Kaur"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Simran Kaur"
              title="Delete"
              aria-label="Delete Simran Kaur"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Karthik Subramanian", "karthik.s@example.com", "+91 97890 34512", "Chennai", "21 May 2026", 1]'>
          <td>Karthik Subramanian</td>
          <td>karthik.s@example.com</td>
          <td>+91 97890 34512</td>
          <td>Chennai</td>
          <td>21 May 2026</td>
          <td>1</td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Karthik Subramanian"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Karthik Subramanian"
              title="Delete"
              aria-label="Delete Karthik Subramanian"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Neha Verma", "neha.verma@example.com", "+91 94150 76543", "Lucknow", "11 Jun 2026", 2]'>
          <td>Neha Verma</td>
          <td>neha.verma@example.com</td>
          <td>+91 94150 76543</td>
          <td>Lucknow</td>
          <td>11 Jun 2026</td>
          <td>2</td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Neha Verma"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Neha Verma"
              title="Delete"
              aria-label="Delete Neha Verma"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Imran Sheikh", "imran.sheikh@example.com", "+91 98200 66554", "Mumbai", "03 Aug 2026", 1]'>
          <td>Imran Sheikh</td>
          <td>imran.sheikh@example.com</td>
          <td>+91 98200 66554</td>
          <td>Mumbai</td>
          <td>03 Aug 2026</td>
          <td>1</td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Imran Sheikh"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Imran Sheikh"
              title="Delete"
              aria-label="Delete Imran Sheikh"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Ananya Bose", "ananya.bose@example.com", "+91 98310 22187", "Kolkata", "25 Sep 2026", 1]'>
          <td>Ananya Bose</td>
          <td>ananya.bose@example.com</td>
          <td>+91 98310 22187</td>
          <td>Kolkata</td>
          <td>25 Sep 2026</td>
          <td>1</td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Ananya Bose"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Ananya Bose"
              title="Delete"
              aria-label="Delete Ananya Bose"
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
    <span className="small text-muted">Showing 1 to 8 of 24 records</span>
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