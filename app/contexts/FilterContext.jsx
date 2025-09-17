"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

const FilterContext = createContext();

export function useFilter() {
  return useContext(FilterContext);
}

export function FilterProvider({ children }) {
  const searchParams = useSearchParams();
  const [filterModalState, setFilterModalState] = useState(false);
  const [amenities, setAmenities] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    const urlMinPrice = searchParams.get("minPrice");
    const urlMaxPrice = searchParams.get("maxPrice");
    const urlAmenities = searchParams.getAll("amenities");

    if (urlMinPrice) setMinPrice(urlMinPrice);
    if (urlMaxPrice) setMaxPrice(urlMaxPrice);
    if (urlAmenities.length > 0) setAmenities(urlAmenities);
  }, []);
  
  return (
    <FilterContext.Provider
      value={{
        filterModalState,
        setFilterModalState,
        amenities,
        setAmenities,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}
