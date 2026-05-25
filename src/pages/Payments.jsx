import { useEffect, useState } from "react";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";

import { db } from "../firebase/config";

function Payments() {

  const [payments, setPayments] =
    useState([]);

  const [guest, setGuest] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const paymentsCollection =
    collection(db, "payments");

  // GET PAYMENTS
  const getPayments = async () => {

    const data =
      await getDocs(paymentsCollection);

    setPayments(
      data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }))
    );
  };

  useEffect(() => {
    getPayments();
  }, []);

  // ADD PAYMENT
  const addPayment = async () => {

    if (!guest || !amount) {
      alert("Fill all fields");
      return;
    }

    await addDoc(paymentsCollection, {

      guest,

      amount,

      status: "Pending",

    });

    setGuest("");
    setAmount("");

    getPayments();
  };

  // UPDATE STATUS
  const updateStatus = async (
    id,
    status
  ) => {

    const paymentDoc =
      doc(db, "payments", id);

    await updateDoc(paymentDoc, {
      status,
    });

    getPayments();
  };

  // STATUS COLORS
  const getStatusColor = (status) => {

    switch (status) {

      case "Paid":
        return "#16A34A";

      default:
        return "#F59E0B";
    }
  };

  return (

    <div style={{ padding: "30px" }}>

      <h1>Payments Management</h1>

      <div style={styles.form}>

        <input
          type="text"
          placeholder="Guest Name"
          value={guest}
          onChange={(e) =>
            setGuest(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <button onClick={addPayment}>
          Add Payment
        </button>

      </div>

      <div style={styles.grid}>

        {payments.map((payment) => (

          <div
            key={payment.id}
            style={styles.card}
          >

            <h2>{payment.guest}</h2>

            <p>
              ₱{payment.amount}
            </p>

            <p>

              Status:
              {" "}

              <span
                style={{
                  color:
                    getStatusColor(
                      payment.status
                    ),
                  fontWeight: "bold",
                }}
              >

                {payment.status}

              </span>

            </p>

            <div style={styles.buttons}>

              <button
                onClick={() =>
                  updateStatus(
                    payment.id,
                    "Paid"
                  )
                }
              >
                Mark Paid
              </button>

              <button
                onClick={() =>
                  updateStatus(
                    payment.id,
                    "Pending"
                  )
                }
              >
                Pending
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

export default Payments;