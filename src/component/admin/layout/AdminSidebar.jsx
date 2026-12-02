import { NavLink } from "react-router-dom";
export default function AdminSidebar() {
  
    return(
    <>
    <aside
  className="sidebar offcanvas-lg offcanvas-start"
  tabIndex={-1}
  id="sidebar"
  aria-label="Sidebar"
>
 <div className="sidebar-brand">
    <NavLink to="/">
      <i className="bi bi-compass" /> Safarnama
    </NavLink>

    <span className="role-tag">Admin Panel</span>

    <button
      type="button"
      className="btn-close btn-close-white d-lg-none"
      data-bs-dismiss="offcanvas"
      data-bs-target="#sidebar"
      aria-label="Close menu"
    />
</div>
  <nav className="side-nav">
    <div className="side-group">Overview</div>
    <NavLink className="side-link active" href="dashboard.html" aria-current="page">
      <i className="bi bi-speedometer2" aria-hidden="true" />
      Dashboard
    </NavLink>
    <div className="side-group">Catalogue</div>
    <NavLink className="side-link" to="/categories">
      <i className="bi bi-tags" aria-hidden="true" />
      Categories
    </NavLink>
    <NavLink className="side-link" to="/destinations">
      <i className="bi bi-geo-alt" aria-hidden="true" />
      Destinations
    </NavLink>
    <NavLink className="side-link" to="/packages">
      <i className="bi bi-suitcase-lg" aria-hidden="true" />
      Tour packages
    </NavLink>
    <NavLink className="side-link" to="/hotels">
      <i className="bi bi-building" aria-hidden="true" />
      Hotels
    </NavLink>
    <NavLink className="side-link" to="/transports">
      <i className="bi bi-truck" aria-hidden="true" />
      Transport
    </NavLink>
    <div className="side-group">People</div>
    <NavLink className="side-link" to="/tourists">
      <i className="bi bi-people" aria-hidden="true" />
      Tourists
    </NavLink>
    <NavLink className="side-link" to="/staff">
      <i className="bi bi-person-badge" aria-hidden="true" />
      Staff
    </NavLink>
    <div className="side-group">Sales</div>
    <NavLink className="side-link" to="/bookings">
      <i className="bi bi-journal-check" aria-hidden="true" />
      Bookings
    </NavLink>
    <NavLink className="side-link" to="/payments">
      <i className="bi bi-credit-card" aria-hidden="true" />
      Payments
    </NavLink>
    <NavLink className="side-link" to="/reports">
      <i className="bi bi-bar-chart" aria-hidden="true" />
      Reports
    </NavLink>
    <div className="side-group">Account</div>
    <NavLink className="side-link" to="/profile">
      <i className="bi bi-person" aria-hidden="true" />
      Profile
    </NavLink>
    <NavLink className="side-link" to="/settings">
      <i className="bi bi-gear" aria-hidden="true" />
      Settings
    </NavLink>
    <NavLink className="side-link" to="/login">
      <i className="bi bi-box-arrow-right" aria-hidden="true" />
      Log out
    </NavLink>
  </nav>
</aside>


    </>
    )
}