import React from "react";

export default function SeatSelector({ seats, selectedSeats, onSelect }) {
  return (
    <div className="grid grid-cols-10 gap-2 justify-center mt-6">
      {seats.map((seat) => {
        const isSelected = selectedSeats.includes(seat.id);
        const seatClass = seat.is_booked
          ? "bg-red-400 cursor-not-allowed"
          : isSelected
          ? "bg-yellow-400"
          : "bg-green-400 hover:bg-green-500";

        return (
          <div
            key={seat.id}
            onClick={() => !seat.is_booked && onSelect(seat.id)}
            className={`${seatClass} w-8 h-8 flex items-center justify-center rounded text-white font-semibold`}
          >
            {seat.number}
          </div>
        );
      })}
    </div>
  );
}
