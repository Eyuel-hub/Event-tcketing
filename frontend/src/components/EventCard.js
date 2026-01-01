import React from "react";
import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  return (
    <div className="flex gap-4">
      <img
        src={`http://localhost:5000${event.poster}`}
        alt={event.title}
        className="w-36 h-52 object-cover rounded-md shadow"
      />

      <h3 className="text-lg font-semibold mt-3">{event.title}</h3>
      <p className="text-gray-600 text-sm">{event.venue}</p>
      <p className="text-sm text-gray-500">{new Date(event.date).toDateString()}</p>
      <p className="text-blue-600 font-bold mt-2">${event.price}</p>

      import {Link} from "react-router-dom";

      <Link
        to={`/event/${event.id}`}
        onClick={() => console.log("Navigating to event:", event.id)}
        className="mt-3 block text-center bg-blue-600 text-white py-2 rounded-lg"
      >
        View Details
      </Link>

    </div>
  );
}
