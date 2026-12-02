export default function ManageTransport(){
    return(
        <>
       <main className="panel-main" id="main">
  
  <div className="panel-head">
    <h1>Manage Transport</h1>
    <div className="head-actions" />
  </div>
  <div className="row g-2 mb-3 toolbar">
    <div className="col-md-4">
      <label className="visually-hidden" htmlFor="srch-transport">
        Search
      </label>
      <div className="input-group input-group-sm">
        <span className="input-group-text">
          <i className="bi bi-search" />
        </span>
        <input
          type="search"
          className="form-control"
          id="srch-transport"
          placeholder="Search this table"
          data-table-search="#transport"
        />
      </div>
    </div>
    <div className="col-auto">
      <label className="visually-hidden" htmlFor="flt-transport">
        Status
      </label>
      <select
        className="form-select form-select-sm"
        id="flt-transport"
        data-table-filter="#transport"
        data-col={6}
      >
        <option value="">All statuses</option>
        <option>Available</option>
        <option>On trip</option>
        <option>Maintenance</option>
      </select>
    </div>
    <div className="col-auto ms-md-auto">
      <button className="btn btn-primary btn-sm" data-action="add">
        <i className="bi bi-plus-lg" /> Add vehicle
      </button>
    </div>
  </div>
  <div className="table-responsive">
    <table
      className="table table-bordered table-hover align-middle data-table"
      id="transport"
      data-labels='["Vehicle", "Type", "Seats", "Rate per km (INR)", "Driver", "Registration", "Status"]'
    >
      <thead>
        <tr>
          <th scope="col">Vehicle</th>
          <th scope="col">Type</th>
          <th scope="col">Seats</th>
          <th scope="col">Rate per km</th>
          <th scope="col">Driver</th>
          <th scope="col">Registration</th>
          <th scope="col">Status</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr data-vals='["Swift Dzire", "Sedan", 4, 13, "Gurpreet Singh", "PB10 AB 2241", "Available"]'>
          <td>Swift Dzire</td>
          <td>Sedan</td>
          <td>4</td>
          <td>₹13</td>
          <td>Gurpreet Singh</td>
          <td>PB10 AB 2241</td>
          <td>
            <span className="badge status status-active">Available</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Swift Dzire PB10 AB 2241"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Swift Dzire PB10 AB 2241"
            >
              <i className="bi bi-pencil" />
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Swift Dzire PB10 AB 2241"
              title="Delete"
              aria-label="Delete Swift Dzire PB10 AB 2241"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Innova Crysta", "SUV", 7, 19, "Rakesh Thakur", "HP01 CD 7788", "On trip"]'>
          <td>Innova Crysta</td>
          <td>SUV</td>
          <td>7</td>
          <td>₹19</td>
          <td>Rakesh Thakur</td>
          <td>HP01 CD 7788</td>
          <td>
            <span className="badge status status-pending">On trip</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Innova Crysta HP01 CD 7788"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Innova Crysta HP01 CD 7788"
            >
              <i className="bi bi-pencil" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Innova Crysta HP01 CD 7788"
              title="Delete"
              aria-label="Delete Innova Crysta HP01 CD 7788"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Tempo Traveller", "Tempo Traveller", 12, 28, "Sukhdev Lal", "PB08 EF 1190", "Available"]'>
          <td>Tempo Traveller</td>
          <td>Tempo Traveller</td>
          <td>12</td>
          <td>₹28</td>
          <td>Sukhdev Lal</td>
          <td>PB08 EF 1190</td>
          <td>
            <span className="badge status status-active">Available</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Tempo Traveller PB08 EF 1190"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Tempo Traveller PB08 EF 1190"
            >
              <i className="bi bi-pencil" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Tempo Traveller PB08 EF 1190"
              title="Delete"
              aria-label="Delete Tempo Traveller PB08 EF 1190"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Volvo 35 seater", "Luxury Coach", 35, 52, "Mohan Das", "DL1C GH 4412", "Maintenance"]'>
          <td>Volvo 35 seater</td>
          <td>Luxury Coach</td>
          <td>35</td>
          <td>₹52</td>
          <td>Mohan Das</td>
          <td>DL1C GH 4412</td>
          <td>
            <span className="badge status status-inactive">Maintenance</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Volvo 35 seater DL1C GH 4412"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Volvo 35 seater DL1C GH 4412"
            >
              <i className="bi bi-pencil" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Volvo 35 seater DL1C GH 4412"
              title="Delete"
              aria-label="Delete Volvo 35 seater DL1C GH 4412"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["WagonR", "Hatchback", 4, 11, "Amit Kumar", "PB65 JK 9034", "On trip"]'>
          <td>WagonR</td>
          <td>Hatchback</td>
          <td>4</td>
          <td>₹11</td>
          <td>Amit Kumar</td>
          <td>PB65 JK 9034</td>
          <td>
            <span className="badge status status-pending">On trip</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View WagonR PB65 JK 9034"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit WagonR PB65 JK 9034"
            >
              <i className="bi bi-pencil" />
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="WagonR PB65 JK 9034"
              title="Delete"
              aria-label="Delete WagonR PB65 JK 9034"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Innova Crysta", "SUV", 7, 19, "Bashir Ahmad", "JK02 LM 5521", "Available"]'>
          <td>Innova Crysta</td>
          <td>SUV</td>
          <td>7</td>
          <td>₹19</td>
          <td>Bashir Ahmad</td>
          <td>JK02 LM 5521</td>
          <td>
            <span className="badge status status-active">Available</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Innova Crysta JK02 LM 5521"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Innova Crysta JK02 LM 5521"
            >
              <i className="bi bi-pencil" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Innova Crysta JK02 LM 5521"
              title="Delete"
              aria-label="Delete Innova Crysta JK02 LM 5521"
            >
              <i className="bi bi-trash" />
            </button>
          </td>
        </tr>
        <tr data-vals='["Ertiga", "SUV", 7, 17, "Harjit Gill", "CH01 NP 3308", "Available"]'>
          <td>Ertiga</td>
          <td>SUV</td>
          <td>7</td>
          <td>₹17</td>
          <td>Harjit Gill</td>
          <td>CH01 NP 3308</td>
          <td>
            <span className="badge status status-active">Available</span>
          </td>
          <td className="text-nowrap">
            <button
              className="btn btn-sm btn-outline-secondary"
              data-action="view"
              title="View"
              aria-label="View Ertiga CH01 NP 3308"
            >
              <i className="bi bi-eye" />
            </button>{" "}
            <button
              className="btn btn-sm btn-outline-primary"
              data-action="edit"
              title="Edit"
              aria-label="Edit Ertiga CH01 NP 3308"
            >
              <i className="bi bi-pencil" />
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              data-bs-toggle="modal"
              data-bs-target="#deleteModal"
              data-name="Ertiga CH01 NP 3308"
              title="Delete"
              aria-label="Delete Ertiga CH01 NP 3308"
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
    <span className="small text-muted">Showing 1 to 7 of 7 records</span>
    <ul className="pagination pagination-sm mb-0">
      <li className="page-item disabled">
        <span className="page-link">Previous</span>
      </li>
      <li className="page-item active">
        <span className="page-link">1</span>
      </li>
      <li className="page-item disabled">
        <span className="page-link">Next</span>
      </li>
    </ul>
  </nav>
</main>

        </>
    )
}