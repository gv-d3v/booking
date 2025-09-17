"use client";

import React from "react";
import MapChart from "../../navbar/map/MapChart";

const DestinationDropdown = ({ destMenuRef, destMenuRef2, destination, setDestination, searchedDestination, dropdowns, toggleDropdowns }) => {
  return (
    <React.Fragment>
      <div
        className={`dropdown-menu destination ${dropdowns.destination ? "show" : ""}`}
        ref={destMenuRef}
        onClick={() => toggleDropdowns("calendar")}
      >
        <MapChart
          setDestination={setDestination}
          destination={destination}
        />
      </div>
      <div
        className={`dropdown-menu destination list ${searchedDestination.length > 0 ? (dropdowns.destination2 ? "show" : "") : null}`}
        ref={destMenuRef2}
        onClick={() => toggleDropdowns("calendar")}
      >
        <ul className="country-ul">
          {searchedDestination.map((destination, index) => {
            return (
              <li
                className="cursor-pointer"
                key={index + 1}
                onClick={e => setDestination(e.target.innerText)}
              >
                <span>{destination.country}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </React.Fragment>
  );
};

export default DestinationDropdown;
