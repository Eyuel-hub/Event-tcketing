// src/pages/CheckoutPage.js
import React, { useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { bookTicket } from "../services/ticketService";
import Loader from "../components/Loader";

export default function CheckoutPage() {
  const { id } = useParams(); // event id from URL
  const { state } = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
  try {
    setLoading(true);

    console.log("BOOKING:", {
      eventId: id,
      seats: state.selectedSeats,
    });

    await bookTicket({
      eventId: Number(id),
      seats: state.selectedSeats,
    });

    alert("Tickets booked successfully!");
    navigate("/my-tickets");
  } catch (err) {
    console.error("BOOKING ERROR:", err.response?.data || err);
    alert(err.response?.data?.message || "Booking failed");
  } finally {
    setLoading(false);
  }
};
  if (loading) return <Loader />;

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      <p><b>Event ID:</b> {id}</p>
      <p><b>Seats:</b> {state?.selectedSeats?.join(", ")}</p>

      <button
        onClick={handlePayment}
        className="mt-6 bg-green-600 text-white w-full py-2 rounded hover:bg-green-700"
      >
        Pay & Confirm
      </button>
    </div>
  );
}
