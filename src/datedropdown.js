import { useState } from "react";
import { dateArray } from "./Data/data";

export default function DateDropdown({ selectedDate, setSelectedDate }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="date-wrapper">
      
      <div
        className="date-header"
        onClick={() => setOpen(!open)}
      >
        <span>{selectedDate}</span>
        <span className={`arrow ${open ? "rotate" : ""}`}>⌄</span>
      </div>

      
      {open && (
        <div className="date-list">
          {dateArray.map((date) => (
            <div
              key={date}
              className={`date-item ${
                date === selectedDate ? "active" : ""
              }`}
              onClick={() => {
                setSelectedDate(date);
                setOpen(false);
              }}
            >
              {date}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
