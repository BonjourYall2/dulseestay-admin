import {
  useEffect,
  useState,
} from "react";

import {
  FaBed,
  FaUsers,
  FaMoneyBill,
  FaClipboardList,
} from "react-icons/fa";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { db }
  from "../firebase";

import "./Dashboard.css";

function Dashboard() {

  const [rooms,
    setRooms] =
    useState(0);

  const [bookings,
    setBookings] =
    useState(0);

  const [users,
    setUsers] =
    useState(0);

  const [revenue,
    setRevenue] =
    useState(0);

  const [chartData,
    setChartData] =
    useState([]);

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics =
    async () => {

      // ROOMS
      const roomSnap =
        await getDocs(
          collection(
            db,
            "rooms"
          )
        );

      setRooms(
        roomSnap.size
      );

      // BOOKINGS
      const bookingSnap =
        await getDocs(
          collection(
            db,
            "bookings"
          )
        );

      setBookings(
        bookingSnap.size
      );

      // USERS
      const userSnap =
        await getDocs(
          collection(
            db,
            "users"
          )
        );

      setUsers(
        userSnap.size
      );

      // REVENUE
      let totalRevenue = 0;

      // CHART DATA
      const monthlyData = {};

      bookingSnap.forEach(
        (doc) => {

          const data =
            doc.data();

          // REVENUE FIX
          const bookingPrice =
            parseFloat(
              data.price
            );

          if (
            !isNaN(
              bookingPrice
            )
          ) {

            totalRevenue +=
              bookingPrice;
          }

          // MONTH ANALYTICS
          const month =
            data.month ||
            "Unknown";

          monthlyData[
            month
          ] =
            (monthlyData[
              month
            ] || 0) + 1;
        }
      );

      setRevenue(
        totalRevenue
      );

      // FORMAT CHART
      const formattedData =
        Object.keys(
          monthlyData
        ).map(
          (month) => ({

            month,

            bookings:
              monthlyData[
                month
              ],
          })
        );

      setChartData(
        formattedData
      );
    };

  return (

    <div className="dashboard">

      {/* TOPBAR */}

      <div className="topbar">

        <h1>
          Overview
        </h1>

        <input
          type="text"
          placeholder="Search analytics..."
        />

      </div>

      {/* STATS */}

      <div className="stats-grid">

        <div className="stat-card">

          <FaClipboardList className="icon blue" />

          <h4>
            TOTAL BOOKINGS
          </h4>

          <h2>
            {bookings}
          </h2>

        </div>

        <div className="stat-card">

          <FaMoneyBill className="icon green" />

          <h4>
            TOTAL REVENUE
          </h4>

          <h2>
            ₱{revenue.toLocaleString()}
          </h2>

        </div>

        <div className="stat-card">

          <FaBed className="icon purple" />

          <h4>
            TOTAL ROOMS
          </h4>

          <h2>
            {rooms}
          </h2>

        </div>

        <div className="stat-card">

          <FaUsers className="icon orange" />

          <h4>
            TOTAL USERS
          </h4>

          <h2>
            {users}
          </h2>

        </div>

      </div>

      {/* MAIN */}

      <div className="main-grid">

        {/* CHART */}

        <div className="chart-card">

          <h2>
            Booking Overview
          </h2>

          <p>
            Monthly bookings analytics
          </p>

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <BarChart
              data={chartData}
            >

              <XAxis
                dataKey="month"
              />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="bookings"
                fill="#2563eb"
                radius={[10,10,0,0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* ACTIVITY */}

        <div className="activity-card">

          <h2>
            Live Analytics
          </h2>

          <div className="activity">

            <p>
              Active Users
            </p>

            <span>
              {users} users
            </span>

          </div>

          <div className="activity">

            <p>
              Total Bookings
            </p>

            <span>
              {bookings} bookings
            </span>

          </div>

          <div className="activity">

            <p>
              Revenue
            </p>

            <span>
              ₱{revenue.toLocaleString()}
            </span>

          </div>

          <div className="activity">

            <p>
              Available Rooms
            </p>

            <span>
              {rooms} rooms
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;