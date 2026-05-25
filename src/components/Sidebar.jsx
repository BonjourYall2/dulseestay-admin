function Sidebar({ setPage }) {

  return (

    <div style={styles.sidebar}>

      <h1 style={styles.logo}>
        DulseeStay
      </h1>

      <button
        style={styles.button}
        onClick={() =>
          setPage("dashboard")
        }
      >
        Dashboard
      </button>

      <button
        style={styles.button}
        onClick={() =>
          setPage("rooms")
        }
      >
        Rooms
      </button>

      <button
        style={styles.button}
        onClick={() =>
          setPage("bookings")
        }
      >
        Bookings
      </button>

      <button
        style={styles.button}
        onClick={() =>
          setPage("users")
        }
      >
        Users
      </button>

      <button
        style={styles.button}
        onClick={() =>
          setPage("payments")
        }
      >
        Payments
      </button>

    </div>
  );
}

const styles = {

  sidebar: {
    width: "250px",
    background: "#0F172A",
    minHeight: "100vh",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  logo: {
    color: "white",
    marginBottom: "30px",
  },

  button: {
    padding: "15px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    background: "#1E293B",
    color: "white",
    fontSize: "16px",
    textAlign: "left",
  },

};

export default Sidebar;