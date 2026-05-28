import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaMapMarkerAlt,
  FaSearch,
  FaTimes,
} from "react-icons/fa";

import { db } from "../firebase/config";

import "../styles/Rooms.css";

function Rooms() {

  const [rooms, setRooms] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [maxPrice, setMaxPrice] =
    useState("");

  const [showAddModal,
    setShowAddModal] =
    useState(false);

  const [showEditModal,
    setShowEditModal] =
    useState(false);

  const [selectedRoom,
    setSelectedRoom] =
    useState(null);

  const [newRoom, setNewRoom] =
    useState({
      name: "",
      location: "",
      price: "",
      image: "",
    });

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

    await addDoc(
      roomsCollection,
      newRoom
    );

    setShowAddModal(false);

    setNewRoom({
      name: "",
      location: "",
      price: "",
      image: "",
    });

    getRooms();
  };

  // DELETE ROOM

  const deleteRoom =
    async (id) => {

    const confirmDelete =
      window.confirm(
        "Delete this room?"
      );

    if (!confirmDelete) return;

    const roomDoc =
      doc(db, "rooms", id);

    await deleteDoc(roomDoc);

    getRooms();
  };

  // OPEN EDIT

  const openEditModal =
    (room) => {

    setSelectedRoom(room);

    setShowEditModal(true);
  };

  // UPDATE ROOM

  const updateRoom =
    async () => {

    const roomDoc =
      doc(
        db,
        "rooms",
        selectedRoom.id
      );

    await updateDoc(
      roomDoc,
      selectedRoom
    );

    setShowEditModal(false);

    getRooms();
  };

  // FILTER

  const filteredRooms =
    rooms.filter((room) => {

      const matchesSearch =

        room.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesPrice =

        maxPrice === "" ||

        Number(room.price) <=
          Number(maxPrice);

      return (
        matchesSearch &&
        matchesPrice
      );
    });

  return (

    <div className="rooms-page">

      {/* HEADER */}

      <div className="rooms-header">

        <h1>
          Room Management
        </h1>

        <p>
          Manage hotel rooms and pricing
        </p>

      </div>

      {/* CONTROLS */}

      <div className="rooms-controls">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search room..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) =>
            setMaxPrice(
              e.target.value
            )
          }
          className="price-filter"
        />

      </div>

      {/* GRID */}

      <div className="rooms-grid">

        {/* ADD ROOM */}

        <div
          className="add-room-card"
          onClick={() =>
            setShowAddModal(true)
          }
        >

          <FaPlus />

          <h2>
            Add Room
          </h2>

          <p>
            Create new hotel room
          </p>

        </div>

        {/* ROOM CARDS */}

        {filteredRooms.map((room) => (

          <div
            key={room.id}
            className="room-card"
          >

            <img
              src={
                room.image &&
                room.image.startsWith("http")
                  ? room.image
                  : "https://via.placeholder.com/400x250?text=No+Image"
              }
              alt={room.name}
              className="room-image"
              onError={(e) => {

                e.target.src =
                  "https://via.placeholder.com/400x250?text=Image+Error";
              }}
            />

            <div className="room-content">

              <h2>
                {room.name}
              </h2>

              <p className="location">

                <FaMapMarkerAlt />

                {room.location}

              </p>

              <h3>

                ₱
                {Number(
                  room.price
                ).toLocaleString()}

              </h3>

              <div className="room-actions">

                <button
                  className="edit-btn"
                  onClick={() =>
                    openEditModal(room)
                  }
                >

                  <FaEdit />

                  Edit

                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteRoom(room.id)
                  }
                >

                  <FaTrash />

                  Delete

                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

      {/* ADD MODAL */}

      {showAddModal && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-top">

              <h2>
                Add Room
              </h2>

              <button
                className="close-btn"
                onClick={() =>
                  setShowAddModal(false)
                }
              >

                <FaTimes />

              </button>

            </div>

            <input
              type="text"
              placeholder="Room Name"
              value={newRoom.name}
              onChange={(e) =>
                setNewRoom({
                  ...newRoom,
                  name: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Location"
              value={newRoom.location}
              onChange={(e) =>
                setNewRoom({
                  ...newRoom,
                  location:
                    e.target.value,
                })
              }
            />

            <input
              type="number"
              placeholder="Price"
              value={newRoom.price}
              onChange={(e) =>
                setNewRoom({
                  ...newRoom,
                  price:
                    e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Image URL"
              value={newRoom.image}
              onChange={(e) =>
                setNewRoom({
                  ...newRoom,
                  image:
                    e.target.value,
                })
              }
            />

            <button
              className="save-btn"
              onClick={addRoom}
            >

              Add Room

            </button>

          </div>

        </div>
      )}

      {/* EDIT MODAL */}

      {showEditModal && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-top">

              <h2>
                Edit Room
              </h2>

              <button
                className="close-btn"
                onClick={() =>
                  setShowEditModal(false)
                }
              >

                <FaTimes />

              </button>

            </div>

            <input
              type="text"
              value={selectedRoom.name}
              onChange={(e) =>
                setSelectedRoom({
                  ...selectedRoom,
                  name:
                    e.target.value,
                })
              }
            />

            <input
              type="text"
              value={selectedRoom.location}
              onChange={(e) =>
                setSelectedRoom({
                  ...selectedRoom,
                  location:
                    e.target.value,
                })
              }
            />

            <input
              type="number"
              value={selectedRoom.price}
              onChange={(e) =>
                setSelectedRoom({
                  ...selectedRoom,
                  price:
                    e.target.value,
                })
              }
            />

            <input
              type="text"
              value={selectedRoom.image}
              onChange={(e) =>
                setSelectedRoom({
                  ...selectedRoom,
                  image:
                    e.target.value,
                })
              }
            />

            <button
              className="save-btn"
              onClick={updateRoom}
            >

              Save Changes

            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Rooms;