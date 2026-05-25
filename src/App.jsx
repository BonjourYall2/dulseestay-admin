import { useState } from "react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";

import Rooms from "./pages/Rooms";

import Bookings from "./pages/Bookings";

import Users from "./pages/Users";

import Payments from "./pages/Payments";

function App() {

  const [page, setPage] =
    useState("dashboard");

  const renderPage = () => {

    switch (page) {

      case "rooms":
        return <Rooms />;

      case "bookings":
        return <Bookings />;

      case "users":
        return <Users />;

      case "payments":
        return <Payments />;

      default:
        return <Dashboard />;
    }
  };

  return (

    <div style={styles.container}>

      <Sidebar setPage={setPage} />

      <div style={styles.content}>

        {renderPage()}

      </div>

    </div>
  );
}

const styles = {

  container: {
    display: "flex",
    background: "#F1F5F9",
    minHeight: "100vh",
  },

  content: {
    flex: 1,
    padding: "30px",
  },

};

export default App;