import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase/config";

function Dashboard() {

  const [roomsCount, setRoomsCount] =
    useState(0);

  const [bookingsCount, setBookingsCount] =
    useState(0);

  const [usersCount, setUsersCount] =
    useState(0);

  const [paymentsCount, setPaymentsCount] =
    useState(0);

  useEffect(() => {

    getDashboardData();

  }, []);

  const getDashboardData = async () => {

    // ROOMS
    const roomsSnapshot =
      await getDocs(
        collection(db, "rooms")
      );

    setRoomsCount(
      roomsSnapshot.docs.length
    );

    // BOOKINGS
    const bookingsSnapshot =
      await getDocs(
        collection(db, "bookings")
      );

    setBookingsCount(
      bookingsSnapshot.docs.length
    );

    // USERS
    const usersSnapshot =
      await getDocs(
        collection(db, "users")
      );

    setUsersCount(
      usersSnapshot.docs.length
    );

    // PAYMENTS
    const paymentsSnapshot =
      await getDocs(
        collection(db, "payments")
      );

    setPaymentsCount(
      paymentsSnapshot.docs.length
    );
  };

  return (

    <div style={{ padding: "30px" }}>

      <h1>Admin Dashboard</h1>

      <div style={styles.grid}>

        <div style={styles.card}>
          <h2>{roomsCount}</h2>
          <p>Total Rooms</p>
        </div>

        <div style={styles.card}>
          <h2>{bookingsCount}</h2>
          <p>Total Bookings</p>
        </div>

        <div style={styles.card}>
          <h2>{usersCount}</h2>
          <p>Total Users</p>
        </div>

        <div style={styles.card}>
          <h2>{paymentsCount}</h2>
          <p>Total Payments</p>
        </div>

      </div>

    </div>
  );
}

const styles = {

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.1)",
  },

};

export default Dashboard;