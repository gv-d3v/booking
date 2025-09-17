"use client";
import { useSearchParams } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";

const SearchContext = createContext();

export function useSearch() {
  return useContext(SearchContext);
}

export function SearchProvider({ children }) {
  const searchParams = useSearchParams();
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedRange, setSelectedRange] = useState(["", ""]);
  const [adults, setAdults] = useState(0);
  const [guestChildren, setGuestChildren] = useState(0);
  const [pets, setPets] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const urlDestination = searchParams.get("destination");
    const urlAdults = searchParams.get("adults");
    const urlChildren = searchParams.get("children");
    const urlPets = searchParams.get("pets");
    const urlStartDate = searchParams.get("startDate");
    const urlEndDate = searchParams.get("endDate");

    if (urlDestination) setDestination(urlDestination);
    if (urlAdults) setAdults(Number(urlAdults));
    if (urlChildren) setGuestChildren(Number(urlChildren));
    if (urlPets) setPets(Number(urlPets));

    if (urlStartDate && urlEndDate) {
      const startDateObj = new Date(urlStartDate);
      const endDateObj = new Date(urlEndDate);

      setSelectedRange([startDateObj, endDateObj]);

      const options = { month: "short", day: "numeric" };
      setStartDate(startDateObj.toLocaleDateString("en-US", options));
      setEndDate(endDateObj.toLocaleDateString("en-US", options));
    }
  }, []);

  useEffect(() => {
    if (destination || startDate || adults > 0 || guestChildren > 0 || pets > 0) {
      const query = [destination, startDate, endDate, adults, guestChildren, pets];
      setSearchQuery(query);
    } else {
      setSearchQuery(null);
    }
  }, [destination, startDate, endDate, adults, guestChildren, pets]);

  const handleReset = () => {
    setDestination("");
    setStartDate("");
    setEndDate("");
    setSelectedRange([null, null]);
    setAdults(0);
    setGuestChildren(0);
    setPets(0);
    setSearchQuery(null);
  };

  return (
    <SearchContext.Provider
      value={{
        destination,
        setDestination,
        startDate,
        setStartDate,
        endDate,
        setEndDate,
        selectedRange,
        setSelectedRange,
        adults,
        setAdults,
        guestChildren,
        setGuestChildren,
        pets,
        setPets,
        searchQuery,
        setSearchQuery,
        handleReset,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}
