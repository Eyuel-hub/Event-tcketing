import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/events");
        setEvents(res.data);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Upcoming Events</h1>

      {events.length === 0 ? (
        <p className="text-center text-gray-600">No events available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              {event.poster && (
                <img
                  src={event.poster}
                  alt={event.title}
                  className="w-40 h-60 object-cover rounded-md shadow"

                />
              )}
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{event.title}</h2>
                <p className="text-gray-600 text-sm mb-2">{event.venue}</p>
                <p className="text-gray-500 text-sm mb-2">
                  {new Date(event.date).toLocaleString()}
                </p>
                <p className="text-blue-600 font-bold mb-3">
                  {event.price} ETB
                </p>
                <button
                  onClick={() => navigate(`/event/${event.id}`)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg"
                >
                  Buy Ticket
                </button>


              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;
