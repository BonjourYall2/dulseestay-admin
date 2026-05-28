import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import {
  FaSearch,
  FaEnvelope,
  FaUser,
  FaPhone,
} from "react-icons/fa";

import { db } from "../firebase/config";

import "../styles/Users.css";

function Users() {

  const [users, setUsers] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const usersCollection =
    collection(db, "users");

  // GET USERS

  const getUsers = async () => {

    const data =
      await getDocs(usersCollection);

    setUsers(
      data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }))
    );
  };

  useEffect(() => {

    getUsers();

  }, []);

  // FILTER USERS

  const filteredUsers =
    users.filter((user) =>

      user.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||

      user.email
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (

    <div className="users-page">

      {/* TOP */}

      <div className="users-top">

        <div>

          <h1>
            User Management
          </h1>

          <p>
            View registered users
          </p>

        </div>

      </div>

      {/* SEARCH */}

      <div className="users-controls">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

      </div>

      {/* USERS */}

      <div className="users-grid">

        {filteredUsers.map((user) => (

          <div
            key={user.id}
            className="user-card"
          >

            {/* PROFILE PHOTO */}

            <div className="profile-wrapper">

              {user.profileImage &&
              user.profileImage.startsWith("http") ? (

                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="profile-image"
                />

              ) : (

                <div className="default-avatar">

                  <FaUser />

                </div>

              )}

            </div>

            {/* INFO */}

            <div className="user-info">

              <h2>
                {user.name || "No Name"}
              </h2>

              <div className="info-box">

                <FaEnvelope />

                <span>
                  {user.email}
                </span>

              </div>

              {user.phone && (

                <div className="info-box">

                  <FaPhone />

                  <span>
                    {user.phone}
                  </span>

                </div>

              )}

              <div className="role-box">

                {user.role || "user"}

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Users;