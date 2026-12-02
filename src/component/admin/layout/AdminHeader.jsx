export default function AdminHeader() {
    return(
    <>
  <header className="topbar">
  <button
    className="btn btn-outline-secondary btn-sm d-lg-none"
    type="button"
    data-bs-toggle="offcanvas"
    data-bs-target="#sidebar"
    aria-controls="sidebar"
    aria-label="Open menu"
  >
    <i className="bi bi-list" />
  </button>
  <span className="topbar-label d-none d-md-inline">Admin Panel</span>
  <div className="ms-auto dropdown">
    <button
      className="btn btn-sm user-btn dropdown-toggle"
      data-bs-toggle="dropdown"
      aria-expanded="false"
    >
      <i className="bi bi-person-circle" /> Admin: R. Malhotra
    </button>
    <ul className="dropdown-menu dropdown-menu-end">
      <li>
        <a className="dropdown-item" href="profile.html">
          <i className="bi bi-person" /> My profile
        </a>
      </li>
      <li>
        <a className="dropdown-item" href="settings.html">
          <i className="bi bi-gear" /> Settings
        </a>
      </li>
      <li>
        <hr className="dropdown-divider" />
      </li>
      <li>
        <a className="dropdown-item" href="login.html">
          <i className="bi bi-box-arrow-right" /> Log out
        </a>
      </li>
    </ul>
  </div>
</header>

  
    </>
    )
}