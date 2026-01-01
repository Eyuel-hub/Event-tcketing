import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function OrganizerDashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await API.get("/organizer/events");
        setEvents(res.data);
      } catch (err) {
        console.error("Failed to load events", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Organizer Dashboard
        </h1>

        <Link
          to="/organizer/create"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700"
        >
          ➕ Create Event
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <DashboardCard
          title="Total Events"
          value={events.length}
          color="blue"
        />
        <DashboardCard
          title="Tickets Sold"
          value={events.reduce((sum, e) => sum + (e.ticketsSold || 0), 0)}
          color="green"
        />
        <DashboardCard
          title="Revenue (ETB)"
          value={events.reduce(
            (sum, e) => sum + (e.revenue || 0),
            0
          )}
          color="purple"
        />
      </div>

      {/* Events Table */}
      <div className="bg-white shadow rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">My Events</h2>
        </div>

        {loading ? (
          <p className="p-6 text-gray-500">Loading events...</p>
        ) : events.length === 0 ? (
          <p className="p-6 text-gray-500">No events created yet.</p>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Venue</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr
                  key={event.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-6 py-4 font-medium">
                    {event.title}
                  </td>
                  <td className="px-6 py-4">
                    {new Date(event.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">{event.venue}</td>
                  <td className="px-6 py-4">{event.price} ETB</td>
                  <td className="px-6 py-4 space-x-2">
                    <Link
                      to={`/event/${event.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                    <button className="text-red-500 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* Small reusable card */
function DashboardCard({ title, value, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    purple: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="bg-white shadow rounded-xl p-6">
      <p className="text-gray-500">{title}</p>
      <h2 className={`text-3xl font-bold mt-2 ${colors[color]}`}>
        {value}
      </h2>
    </div>
  );
}
