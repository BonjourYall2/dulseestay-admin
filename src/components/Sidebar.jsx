import "./Sidebar.css";

function Sidebar({
  activePage,
  setActivePage,
  handleLogout,
}) {

  return (

    <div className="sidebar">

      <h2 className="logo">
        DulseeStay
      </h2>

      <button
        className={
          activePage ===
          "dashboard"
            ? "active"
            : ""
        }
        onClick={() =>
          setActivePage(
            "dashboard"
          )
        }
      >
        Dashboard
      </button>

      <button
        className={
          activePage ===
          "rooms"
            ? "active"
            : ""
        }
        onClick={() =>
          setActivePage(
            "rooms"
          )
        }
      >
        Rooms
      </button>

      <button
        className={
          activePage ===
          "bookings"
            ? "active"
            : ""
        }
        onClick={() =>
          setActivePage(
            "bookings"
          )
        }
      >
        Bookings
      </button>

      <button
        className={
          activePage ===
          "users"
            ? "active"
            : ""
        }
        onClick={() =>
          setActivePage(
            "users"
          )
        }
      >
        Users
      </button>

      <button
        className="logout"
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>
  );
}

export default Sidebar;