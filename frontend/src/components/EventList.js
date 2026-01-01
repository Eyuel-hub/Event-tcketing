import React from "react";
import EventCard from "./EventCard";

export default function EventList({ events }) {
  if (!events.length)
    return <p className="text-center text-gray-500 mt-6">No events available.</p>;

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
