import React from "react";

export default function TicketCard({ ticket }) {
  return (
    <div className="bg-white shadow p-4 rounded-lg flex justify-between items-center">
      <div>
        <h3 className="text-lg font-bold">{ticket.event_title}</h3>
        <p className="text-gray-500 text-sm">{ticket.venue}</p>
        <p className="text-sm text-gray-400">
          {new Date(ticket.date).toLocaleString()}
        </p>
      </div>
      <div>
        <img
          src={ticket.qr_code}
          alt="QR Code"
          className="w-20 h-20 border rounded"
        />
      </div>
    </div>
  );
}
