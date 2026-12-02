export default function AdminDashboard() {
    return(
    <>
    
   <main className="panel-main" id="main">
  <div className="demo-banner">
    Demonstration data. Nothing on this page is saved to a server.
  </div>
  <div className="panel-head">
    <h1>Dashboard</h1>
    <div className="head-actions" />
  </div>
  <div className="row g-3 mb-3">
    <div className="col-6 col-md-4 col-xl-2">
      <a className="stat-tile" href="tourists.html">
        <i className="bi bi-people" aria-hidden="true" />
        <span>Tourists</span>
        <strong>126</strong>
      </a>
    </div>
    <div className="col-6 col-md-4 col-xl-2">
      <a className="stat-tile" href="staff.html">
        <i className="bi bi-person-badge" aria-hidden="true" />
        <span>Staff</span>
        <strong>4</strong>
      </a>
    </div>
    <div className="col-6 col-md-4 col-xl-2">
      <a className="stat-tile" href="destinations.html">
        <i className="bi bi-geo-alt" aria-hidden="true" />
        <span>Destinations</span>
        <strong>9</strong>
      </a>
    </div>
    <div className="col-6 col-md-4 col-xl-2">
      <a className="stat-tile" href="packages.html">
        <i className="bi bi-suitcase-lg" aria-hidden="true" />
        <span>Packages</span>
        <strong>9</strong>
      </a>
    </div>
    <div className="col-6 col-md-4 col-xl-2">
      <a className="stat-tile" href="hotels.html">
        <i className="bi bi-building" aria-hidden="true" />
        <span>Hotels</span>
        <strong>9</strong>
      </a>
    </div>
    <div className="col-6 col-md-4 col-xl-2">
      <a className="stat-tile" href="bookings.html">
        <i className="bi bi-journal-check" aria-hidden="true" />
        <span>Bookings</span>
        <strong>214</strong>
      </a>
    </div>
  </div>
  <div className="row g-3 mb-4">
    <div className="col-6 col-lg-3">
      <a className="status-tile" href="bookings.html">
        <span>
          <span className="badge status status-pending">Pending</span>
        </span>
        <strong>18</strong>
      </a>
    </div>
    <div className="col-6 col-lg-3">
      <a className="status-tile" href="bookings.html">
        <span>
          <span className="badge status status-confirmed">Confirmed</span>
        </span>
        <strong>41</strong>
      </a>
    </div>
    <div className="col-6 col-lg-3">
      <a className="status-tile" href="bookings.html">
        <span>
          <span className="badge status status-completed">Completed</span>
        </span>
        <strong>139</strong>
      </a>
    </div>
    <div className="col-6 col-lg-3">
      <a className="status-tile" href="bookings.html">
        <span>
          <span className="badge status status-cancelled">Cancelled</span>
        </span>
        <strong>16</strong>
      </a>
    </div>
  </div>
  <div className="row g-4 mb-4">
    <div className="col-lg-8">
      <div className="panel-box">
        <h2 className="h6">Monthly revenue (in lakh rupees)</h2>
        <div className="bar-chart" role="img" aria-label="Bar chart">
          <div className="bar-col">
            <span className="bar-val">3.1L</span>
            <div className="bar" style={{ height: "44%" }} />
            <span className="bar-lbl">Apr</span>
          </div>
          <div className="bar-col">
            <span className="bar-val">4.8L</span>
            <div className="bar" style={{ height: "69%" }} />
            <span className="bar-lbl">May</span>
          </div>
          <div className="bar-col">
            <span className="bar-val">6.2L</span>
            <div className="bar" style={{ height: "89%" }} />
            <span className="bar-lbl">Jun</span>
          </div>
          <div className="bar-col">
            <span className="bar-val">4.1L</span>
            <div className="bar" style={{ height: "59%" }} />
            <span className="bar-lbl">Jul</span>
          </div>
          <div className="bar-col">
            <span className="bar-val">5.5L</span>
            <div className="bar" style={{ height: "79%" }} />
            <span className="bar-lbl">Aug</span>
          </div>
          <div className="bar-col">
            <span className="bar-val">6.9L</span>
            <div className="bar" style={{ height: "100%" }} />
            <span className="bar-lbl">Sep</span>
          </div>
          <div className="bar-col">
            <span className="bar-val">4.1L</span>
            <div className="bar" style={{ height: "59%" }} />
            <span className="bar-lbl">Oct</span>
          </div>
        </div>
      </div>
    </div>
    <div className="col-lg-4">
      <div className="panel-box">
        <h2 className="h6">Revenue summary</h2>
        <dl className="facts">
          <dt>Total revenue (2026)</dt>
          <dd>₹ 34,70,000</dd>
          <dt>This month</dt>
          <dd>₹ 4,12,300</dd>
          <dt>Pending payments</dt>
          <dd>₹ 3,28,500</dd>
          <dt>Refunds issued</dt>
          <dd>₹ 48,200</dd>
        </dl>
        <a href="payments.html">View payment records</a>
      </div>
      <div className="panel-box">
        <h2 className="h6">Shortcuts</h2>
        <div className="d-grid gap-2">
          <a className="btn btn-sm btn-outline-primary" href="packages.html">
            Add tour package
          </a>
          <a
            className="btn btn-sm btn-outline-primary"
            href="destinations.html"
          >
            Add destination
          </a>
          <a className="btn btn-sm btn-outline-primary" href="staff.html">
            Manage staff
          </a>
          <a className="btn btn-sm btn-outline-primary" href="reports.html">
            Open reports
          </a>
        </div>
      </div>
    </div>
  </div>
  <div className="panel-box">
    <div className="d-flex justify-content-between">
      <h2 className="h6">Recent bookings</h2>
      <a className="small" href="bookings.html">
        All bookings
      </a>
    </div>
    <div className="table-responsive">
      <table
        className="table table-bordered table-hover align-middle data-table"
        id="recent"
      >
        <thead>
          <tr>
            <th scope="col">Reference</th>
            <th scope="col">Tourist</th>
            <th scope="col">Type</th>
            <th scope="col">Booking</th>
            <th scope="col">Travel dates</th>
            <th scope="col">Amount</th>
            <th scope="col">Payment</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <a href="booking-details.html">STT-2026-0214</a>
            </td>
            <td>Aarav Mehta</td>
            <td>Package</td>
            <td>Manali Snow and Adventure Escape</td>
            <td>12 Dec - 16 Dec 2026</td>
            <td className="text-end">₹38,850</td>
            <td>
              <span className="badge status status-paid">Paid</span>
            </td>
            <td>
              <span className="badge status status-confirmed">Confirmed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-primary"
                href="booking-details.html"
              >
                View
              </a>
            </td>
          </tr>
          <tr>
            <td>
              <a href="booking-details.html">STT-2026-0213</a>
            </td>
            <td>Priya Nair</td>
            <td>Hotel</td>
            <td>Palm Cove Beach Resort, Goa</td>
            <td>20 Nov - 23 Nov 2026</td>
            <td className="text-end">₹20,475</td>
            <td>
              <span className="badge status status-partially-paid">
                Partially Paid
              </span>
            </td>
            <td>
              <span className="badge status status-confirmed">Confirmed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-primary"
                href="booking-details.html"
              >
                View
              </a>
            </td>
          </tr>
          <tr>
            <td>
              <a href="booking-details.html">STT-2026-0212</a>
            </td>
            <td>Rohan Gupta</td>
            <td>Package</td>
            <td>Rishikesh Rafting and Yoga Break</td>
            <td>07 Nov - 10 Nov 2026</td>
            <td className="text-end">₹42,210</td>
            <td>
              <span className="badge status status-pending">Pending</span>
            </td>
            <td>
              <span className="badge status status-pending">Pending</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-primary"
                href="booking-details.html"
              >
                View
              </a>
            </td>
          </tr>
          <tr>
            <td>
              <a href="booking-details.html">STT-2026-0211</a>
            </td>
            <td>Simran Kaur</td>
            <td>Destination</td>
            <td>Jim Corbett, guided safari</td>
            <td>15 Nov - 17 Nov 2026</td>
            <td className="text-end">₹40,320</td>
            <td>
              <span className="badge status status-paid">Paid</span>
            </td>
            <td>
              <span className="badge status status-confirmed">Confirmed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-primary"
                href="booking-details.html"
              >
                View
              </a>
            </td>
          </tr>
          <tr>
            <td>
              <a href="booking-details.html">STT-2026-0209</a>
            </td>
            <td>Karthik Subramanian</td>
            <td>Package</td>
            <td>Kerala Backwaters Honeymoon</td>
            <td>03 Jan - 08 Jan 2027</td>
            <td className="text-end">₹68,250</td>
            <td>
              <span className="badge status status-pending">Pending</span>
            </td>
            <td>
              <span className="badge status status-pending">Pending</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-primary"
                href="booking-details.html"
              >
                View
              </a>
            </td>
          </tr>
          <tr>
            <td>
              <a href="booking-details.html">STT-2026-0204</a>
            </td>
            <td>Neha Verma</td>
            <td>Hotel</td>
            <td>Amber Haveli Heritage Hotel, Jaipur</td>
            <td>18 Oct - 20 Oct 2026</td>
            <td className="text-end">₹11,340</td>
            <td>
              <span className="badge status status-paid">Paid</span>
            </td>
            <td>
              <span className="badge status status-completed">Completed</span>
            </td>
            <td>
              <a
                className="btn btn-sm btn-outline-primary"
                href="booking-details.html"
              >
                View
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>


    </>
    )
}