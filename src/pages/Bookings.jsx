import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";

import {
  FaSearch,
  FaTimes,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaCheck,
  FaBan,
} from "react-icons/fa";

import { db } from "../firebase/config";

import "../styles/Bookings.css";

function Bookings() {

  const [bookings, setBookings] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [statusFilter,
    setStatusFilter] =
    useState("All");

  const [showCancelModal,
    setShowCancelModal] =
    useState(false);

  const [selectedBooking,
    setSelectedBooking] =
    useState(null);

  const [cancelReason,
    setCancelReason] =
    useState("");

  const [additionalComment,
    setAdditionalComment] =
    useState("");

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

  // ACCEPT BOOKING

  const acceptBooking =
    async (booking) => {

    const bookingDoc =
      doc(
        db,
        "bookings",
        booking.id
      );

    await updateDoc(bookingDoc, {

      status: "Confirmed",
    });

    getBookings();
  };

  // OPEN CANCEL MODAL

  const openCancelModal =
    (booking) => {

    setSelectedBooking(booking);

    setShowCancelModal(true);
  };

  // CANCEL BOOKING

  const cancelBooking =
    async () => {

    const bookingDoc =
      doc(
        db,
        "bookings",
        selectedBooking.id
      );

    await updateDoc(bookingDoc, {

      status: "Cancelled",

      cancelReason,

      additionalComment,
    });

    alert(
      "Booking Cancelled"
    );

    setShowCancelModal(false);

    setCancelReason("");

    setAdditionalComment("");

    getBookings();
  };

  // FILTER

  const filteredBookings =
    bookings.filter((booking) => {

      const matchesSearch =

        booking.roomName
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        booking.userName
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesStatus =

        statusFilter === "All" ||

        booking.status ===
          statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  return (

    <div className="bookings-page">

      {/* TOP */}

      <div className="bookings-top">

        <div>

          <h1>
            Booking Management
          </h1>

          <p>
            Manage hotel reservations
          </p>

        </div>

      </div>

      {/* SEARCH */}

      <div className="booking-controls">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search booking..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value
            )
          }
        >

          <option>
            All
          </option>

          <option>
            Pending
          </option>

          <option>
            Confirmed
          </option>

          <option>
            Cancelled
          </option>

        </select>

      </div>

      {/* CARDS */}

      <div className="booking-grid">

        {filteredBookings.map(
          (booking) => (

          <div
            key={booking.id}
            className="booking-card"
          >

            <img
              src={booking.image}
              alt=""
            />

            <div className="booking-content">

              <div className="booking-top-row">

                <h2>
                  {booking.roomName}
                </h2>

                <span
                  className={`status ${booking.status}`}
                >

                  {booking.status}

                </span>

              </div>

              <p className="guest-name">

                Guest:
                {" "}
                {booking.userName}

              </p>

              <div className="booking-info">

                <div>

                  <FaCalendarAlt />

                  <span>
                    {booking.checkIn}
                  </span>

                </div>

                <div>

                  <FaMoneyBillWave />

                  <span>
                    ₱
                    {Number(
                      booking.price
                    ).toLocaleString()}
                  </span>

                </div>

              </div>

              {/* CANCEL INFO */}

              {booking.status ===
                "Cancelled" && (

                <div className="cancel-box">

                  <h4>
                    Cancel Reason
                  </h4>

                  <p>
                    {
                      booking.cancelReason
                    }
                  </p>

                  {booking.additionalComment && (

                    <small>

                      {
                        booking.additionalComment
                      }

                    </small>
                  )}

                </div>
              )}

              {/* BUTTONS */}

              {booking.status === "Pending" ? (

                <div className="booking-actions">

                  <button
                    className="accept-btn"
                    onClick={() => {

                      const confirmAccept =
                        window.confirm(
                          "Are you sure you want to ACCEPT this booking?"
                        );

                      if (
                        confirmAccept
                      ) {

                        acceptBooking(
                          booking
                        );
                      }
                    }}
                  >

                    <FaCheck />

                    Accept

                  </button>

                  <button
                    className="cancel-btn"
                    onClick={() => {

                      const confirmCancel =
                        window.confirm(
                          "Are you sure you want to CANCEL this booking?"
                        );

                      if (
                        confirmCancel
                      ) {

                        openCancelModal(
                          booking
                        );
                      }
                    }}
                  >

                    <FaBan />

                    Cancel

                  </button>

                </div>

              ) : (

                <div className="final-status-box">

                  {booking.status ===
                    "Confirmed" ? (

                    <div className="approved-box">

                      <FaCheck />

                      Booking Approved

                    </div>

                  ) : (

                    <div className="cancelled-box">

                      <FaBan />

                      Booking Cancelled

                    </div>

                  )}

                </div>

              )}

            </div>

          </div>
        ))}

      </div>

      {/* CANCEL MODAL */}

      {showCancelModal && (

        <div className="modal-overlay">

          <div className="modal">

            <div className="modal-top">

              <h2>
                Cancel Booking
              </h2>

              <button
                className="close-btn"
                onClick={() =>
                  setShowCancelModal(false)
                }
              >

                <FaTimes />

              </button>

            </div>

            {/* REASON */}

            <label>
              Reason
            </label>

            <select
              value={cancelReason}
              onChange={(e) =>
                setCancelReason(
                  e.target.value
                )
              }
            >

              <option value="">
                Select Reason
              </option>

              <option>
                Room unavailable
              </option>

              <option>
                Payment issue
              </option>

              <option>
                Double booking
              </option>

              <option>
                Invalid reservation
              </option>

              <option>
                Maintenance issue
              </option>

            </select>

            {/* COMMENT */}

            <label>
              Additional Comments
            </label>

            <textarea
              placeholder="Type comments here..."
              value={
                additionalComment
              }
              onChange={(e) =>
                setAdditionalComment(
                  e.target.value
                )
              }
            />

            <button
              className="save-btn"
              onClick={
                cancelBooking
              }
            >

              Confirm Cancellation

            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Bookings;