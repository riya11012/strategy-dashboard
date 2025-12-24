import React, { useState } from "react";
import DateDropdown from "./datedropdown";
import { strategyArray } from "./Data/data";
import "./Styles/style.css";

const views = ["Bullish", "Bearish", "RangeBound", "Volatile"];

function App() {
  const [selectedView, setSelectedView] = useState("Bullish");
  const [selectedDate, setSelectedDate] = useState("24-Apr-2024");

  const currentView = strategyArray.find(
    (item) => item.view === selectedView
  );

  const strategies =
    currentView?.value[selectedDate] || [];

    const strategyCountMap = {};

    for (let i = 0; i < strategies.length; i++) {
      const strategy = strategies[i];
      
      if (strategyCountMap[strategy]) {
        strategyCountMap[strategy] = strategyCountMap[strategy] + 1;
      } else {
        
        strategyCountMap[strategy] = 1;
      }
    }

  return (
    <div className="container">
      <div className="toggle">
        {views.map((view) => (
          <button
            key={view}
            className={view === selectedView ? "active" : ""}
            onClick={() => setSelectedView(view)}
          >
            {view}
          </button>
        ))}
      </div>

    
      <DateDropdown
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />

    
      <div className="cards">
        {Object.keys(strategyCountMap).length === 0 ? (
          <div className="empty">
            No strategies available for <b>{selectedDate}</b>
          </div>
        ) : (
          Object.entries(strategyCountMap).map(([name, count]) => (
            <div className="card" key={name}>
              <div className="title">{name}</div>
              <div className="count">
                {count} {count === 1 ? "Strategy" : "Strategies"}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
