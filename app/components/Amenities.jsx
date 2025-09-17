"use client";

import { amenitiesList } from "../db/amenitiesList";

export default function Amenities({ accomm }) {

  const amenitiesMap = Object.fromEntries(
    amenitiesList.map(el => [el.name, el.icon])
  );

  return (
    <div className="section2" id="amenities">
      <h1>Amenities</h1>
      <div className="amenities-col">
        {accomm.amenities?.length > 0 ? (
          accomm.amenities.map((amenity, index) => (
            <div className="amenities-row" key={index}>
              <div className="amenities-checkbox-container">
                <label htmlFor={amenity}>
                  <span>{amenitiesMap[amenity]}</span>
                  {amenity}
                </label>
              </div>
            </div>
          ))
        ) : (
          <span className="no-amenities">No amenities enlisted</span>
        )}
      </div>
    </div>
  );
}
