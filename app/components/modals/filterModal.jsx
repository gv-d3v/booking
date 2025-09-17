"use client";
import { amenitiesList } from "@/app/db/amenitiesList";
import React, { useState } from "react";

export default function FilterModal({ setFilterModalState, amenities, setAmenities, minPrice, setMinPrice, maxPrice, setMaxPrice }) {
  const [checkedAmenities, setCheckedAmenities] = useState(amenities);
  const [localMinPrice, setLocalMinPrice] = useState(minPrice || "");
  const [localMaxPrice, setLocalMaxPrice] = useState(maxPrice || "");

  const chunkArray = (array, chunkSize) => {
    const result = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      result.push(array.slice(i, i + chunkSize));
    }
    return result;
  };
  const chunkedAmenities = chunkArray(amenitiesList, 4);

  const handleCheck = e => {
    const { checked, value } = e.target;
    setCheckedAmenities(prev => (checked ? [...prev, value] : prev.filter(item => item !== value)));
  };

  const filterButton = () => {
    setMinPrice(localMinPrice);
    setMaxPrice(localMaxPrice);
    setAmenities(checkedAmenities);
    setFilterModalState(false);
  };

  const clearFilterButton = () => {
    setMinPrice("");
    setMaxPrice("");
    setAmenities([]);
    setFilterModalState(false);
  };

  const filterOnEnter = e => {
    if (e.key === "Enter") {
      e.preventDefault();
      filterButton();
    }
  };

  return (
    <div
      className="modal-container filter show"
      tabIndex={0}
      onKeyDown={filterOnEnter}
    >
      <button
        className="exit-button"
        onClick={() => setFilterModalState(false)}
      >
        X
      </button>
      <div>
        <h2>Filters</h2>

        <div className="price-filter">
          <h1>Price range</h1>
          <input
            type="number"
            placeholder="Min"
            value={localMinPrice}
            onChange={e => setLocalMinPrice(e.target.value)}
          />
          <span> - </span>
          <input
            type="number"
            placeholder="Max"
            value={localMaxPrice}
            onChange={e => setLocalMaxPrice(e.target.value)}
          />
        </div>

        <div className="amenities filterA">
          <h1>Amenities</h1>
          {chunkedAmenities.map((chunk, index) => (
            <div
              className="amenities-row"
              key={index}
            >
              {chunk.map((amenitie, idx) => (
                <div
                  className="amenities-checkbox-container"
                  key={idx}
                >
                  <input
                    type="checkbox"
                    id={amenitie.name}
                    value={amenitie.name}
                    onChange={handleCheck}
                    checked={checkedAmenities.includes(amenitie.name)}
                  />
                  <label htmlFor={amenitie.name}>
                    {amenitie.icon} {amenitie.name}
                  </label>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="filter-button-container">
        <button
          className="filter-button clear"
          onClick={clearFilterButton}
        >
          Clear filters
        </button>
        <button
          className="filter-button"
          onClick={filterButton}
        >
          Filter
        </button>
      </div>
    </div>
  );
}
