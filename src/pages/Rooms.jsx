import { useState, useEffect } from "react";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase/config";

function Rooms() {

  const [roomName, setRoomName] =
    useState("");

  const [location, setLocation] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [imageUrl, setImageUrl] =
    useState("");

  const [rooms, setRooms] =
    useState([]);

  const [editingId, setEditingId] =
    useState(null);

  // SEARCH
  const [search, setSearch] =
    useState("");

  // FILTER
  const [priceFilter, setPriceFilter] =
    useState("");

  const roomsCollection =
    collection(db, "rooms");

  // GET ROOMS
  const getRooms = async () => {

    const data =
      await getDocs(roomsCollection);

    setRooms(
      data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }))
    );
  };

  useEffect(() => {
    getRooms();
  }, []);

  // ADD ROOM
  const addRoom = async () => {

    await addDoc(roomsCollection, {
      name: roomName,
      location,
      price,
      image: imageUrl,
    });

    alert("Room Added!");

    clearInputs();

    getRooms();
  };

  // DELETE ROOM
  const deleteRoom = async (id) => {

    const roomDoc =
      doc(db, "rooms", id);

    await deleteDoc(roomDoc);

    getRooms();
  };

  // EDIT ROOM
  const editRoom = (room) => {

    setEditingId(room.id);

    setRoomName(room.name);

    setLocation(room.location);

    setPrice(room.price);

    setImageUrl(room.image);
  };

  // UPDATE ROOM
  const updateRoom = async () => {

    const roomDoc =
      doc(db, "rooms", editingId);

    await updateDoc(roomDoc, {

      name: roomName,

      location,

      price,

      image: imageUrl,

    });

    alert("Room Updated!");

    setEditingId(null);

    clearInputs();

    getRooms();
  };

  // CLEAR INPUTS
  const clearInputs = () => {

    setRoomName("");

    setLocation("");

    setPrice("");

    setImageUrl("");
  };

  // FILTERED ROOMS
  const filteredRooms = rooms.filter(
    (room) => {

      const matchesSearch =
        room.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesPrice =
        priceFilter === "" ||
        Number(room.price)
          <= Number(priceFilter);

      return (
        matchesSearch &&
        matchesPrice
      );
    }
  );

  return (

    <div style={{ padding: "30px" }}>

      <h1>Room Management</h1>

      {/* SEARCH + FILTER */}

      <div style={styles.searchContainer}>

        <input
          type="text"
          placeholder="Search Room"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Max Price"
          value={priceFilter}
          onChange={(e) =>
            setPriceFilter(
              e.target.value
            )
          }
        />

      </div>

      {/* FORM */}

      <div style={styles.form}>

        <input
          type="text"
          placeholder="Room Name"
          value={roomName}
          onChange={(e) =>
            setRoomName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) =>
            setImageUrl(e.target.value)
          }
        />

        {editingId ? (

          <button onClick={updateRoom}>
            Update Room
          </button>

        ) : (

          <button onClick={addRoom}>
            Add Room
          </button>

        )}

      </div>

      {/* ROOM LIST */}

      <div style={styles.grid}>

        {filteredRooms.map((room) => (

          <div
            key={room.id}
            style={styles.card}
          >

            <img
              src={room.image}
              alt={room.name}
              style={styles.image}
            />

            <div style={{ padding: "20px" }}>

              <h2>{room.name}</h2>

              <p>{room.location}</p>

              <p>₱{room.price}</p>

              <div style={styles.buttons}>

                <button
                  onClick={() =>
                    editRoom(room)
                  }
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteRoom(room.id)
                  }
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

const styles = {

  searchContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "white",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.1)",
  },

  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },

  buttons: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },

};

export default Rooms;