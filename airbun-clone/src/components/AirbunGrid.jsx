import React from "react";
import places from "../data/places";
import "./AirbunGrid.css";

function AirbunGrid() {
  return (
    <div className="grid-container">
      {places.map((place) => (
        <div className="grid-item" key={place.id}>
          <img src={place.img} alt={place.name} />
          <h4>{place.name}</h4>
          <p className="price">{place.price}</p>
        </div>
      ))}
    </div>
  );
}

export default AirbunGrid;
