import { useEffect, useState } from "react";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase/config";

function Users() {

  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [editingId, setEditingId] =
    useState(null);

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

  // ADD USER
  const addUser = async () => {

    if (!name || !email) {
      alert("Fill all fields");
      return;
    }

    await addDoc(usersCollection, {
      name,
      email,
    });

    alert("User Added!");

    setName("");
    setEmail("");

    getUsers();
  };

  // DELETE USER
  const deleteUser = async (id) => {

    const userDoc =
      doc(db, "users", id);

    await deleteDoc(userDoc);

    alert("User Deleted!");

    getUsers();
  };

  // EDIT USER
  const editUser = (user) => {

    setEditingId(user.id);

    setName(user.name);

    setEmail(user.email);
  };

  // UPDATE USER
  const updateUser = async () => {

    const userDoc =
      doc(db, "users", editingId);

    await updateDoc(userDoc, {
      name,
      email,
    });

    alert("User Updated!");

    setEditingId(null);

    setName("");
    setEmail("");

    getUsers();
  };

  return (

    <div style={{ padding: "30px" }}>

      <h1>User Management</h1>

      {/* FORM */}

      <div style={styles.form}>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        {editingId ? (

          <button onClick={updateUser}>
            Update User
          </button>

        ) : (

          <button onClick={addUser}>
            Add User
          </button>

        )}

      </div>

      {/* USERS */}

      <div style={styles.grid}>

        {users.map((user) => (

          <div
            key={user.id}
            style={styles.card}
          >

            <h2>{user.name}</h2>

            <p>{user.email}</p>

            <div style={styles.buttons}>

              <button
                onClick={() =>
                  editUser(user)
                }
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deleteUser(user.id)
                }
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

const styles = {

  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "15px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.1)",
  },

  buttons: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

};

export default Users;