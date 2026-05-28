import { useState } from "react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";

import Rooms from "./pages/Rooms";

import Bookings from "./pages/Bookings";

import Users from "./pages/Users";

import "./App.css";

function App() {

  const [isLoggedIn,
    setIsLoggedIn] =
    useState(false);

  const [activePage,
    setActivePage] =
    useState("dashboard");

  const [email,
    setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  // LOGIN
  const handleLogin =
    (e) => {

      e.preventDefault();

      if (
        email === "admin@gmail.com" &&
        password === "123456"
      ) {

        setIsLoggedIn(true);

      } else {

        alert(
          "Invalid admin account"
        );
      }
    };

  // LOGOUT
  const handleLogout =
    () => {

      setIsLoggedIn(false);
    };

  // LOGIN PAGE
  if (!isLoggedIn) {

    return (

      <div className="login-page">

        {/* LEFT */}

        <div className="left-side">

          <h1>
            Dulsee Stay
          </h1>

        </div>

        {/* LINE */}

        <div className="divider"></div>

        {/* RIGHT */}

        <div className="right-side">

          <h2>
            Welcome
          </h2>

          <p>
            Please login to admin dashboard.
          </p>

          <form
            onSubmit={
              handleLogin
            }
          >

            <input
              type="email"
              placeholder="Username"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              required
            />

            <button type="submit">
              LOGIN
            </button>

          </form>

          <span>
            Forgotten Your Password?
          </span>

        </div>

      </div>
    );
  }

  return (

    <div className="app-container">

      <Sidebar
        activePage={
          activePage
        }
        setActivePage={
          setActivePage
        }
        handleLogout={
          handleLogout
        }
      />

      <div className="content">

        {activePage ===
          "dashboard" && (
          <Dashboard />
        )}

        {activePage ===
          "rooms" && (
          <Rooms />
        )}

        {activePage ===
          "bookings" && (
          <Bookings />
        )}

        {activePage ===
          "users" && (
          <Users />
        )}

      </div>

    </div>
  );
}

export default App;