import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase/config";

function Bookings() {

  const [bookings, setBookings] =
    useState([]);

  const bookingsCollection =
    collection(db, "bookings");

  // GET BOOKINGS
  const getBookings = async () => {

    const data =
      await getDocs(bookingsCollection);

    setBookings(
      data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }))
    );
  };

  useEffect(() => {
    getBookings();
  }, []);

  // UPDATE STATUS
  const updateStatus = async (
    id,
    status
  ) => {

    const bookingDoc =
      doc(db, "bookings", id);

    await updateDoc(bookingDoc, {
      status,
    });

    getBookings();
  };

  // STATUS COLORS
  const getStatusColor = (status) => {

    switch (status) {

      case "Approved":
        return "#16A34A";

      case "Cancelled":
        return "#DC2626";

      default:
        return "#F59E0B";
    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h1>Booking Management</h1>

      <div style={styles.grid}>

        {bookings.map((booking) => (

          <div
            key={booking.id}
            style={styles.card}
          >

            <h2>
              {booking.roomName}
            </h2>

            <p>
              Guest:
              {" "}
              {booking.userName}
            </p>

            <p>
              Check In:
              {" "}
              {booking.checkIn}
            </p>

            <p>
              Check Out:
              {" "}
              {booking.checkOut}
            </p>

            <p>

              Status:
              {" "}

              <span
                style={{
                  color:
                    getStatusColor(
                      booking.status
                    ),
                  fontWeight: "bold",
                }}
              >

                {booking.status}

              </span>

            </p>

            <div style={styles.buttons}>

              <button
                onClick={() =>
                  updateStatus(
                    booking.id,
                    "Approved"
                  )
                }
              >
                Approve
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    booking.id,
                    "Cancelled"
                  )
                }
              >
                Cancel
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

const styles = {

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(300px, 1fr))",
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
    marginTop: "15px",
  },

};

export default Bookings;