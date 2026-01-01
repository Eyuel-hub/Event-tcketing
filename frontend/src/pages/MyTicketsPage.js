// src/pages/MyTicketsPage.js
import React, { useEffect, useState } from "react";
import { getMyTickets } from "../services/ticketService";
import TicketCard from "../components/TicketCard";
import Loader from "../components/Loader";

export default function MyTicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const data = await getMyTickets();
        setTickets(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">My Tickets</h2>
      {tickets.length ? (
        <div className="space-y-4">
          {tickets.map((t) => (
            <TicketCard key={t.id} ticket={t} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-6">No tickets yet.</p>
      )}
    </div>
  );
}
