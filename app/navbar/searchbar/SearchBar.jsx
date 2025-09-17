"use client";
import React, { useEffect, useRef, useState } from "react";
import DestinationDropdown from "../../common/dropdown/destinationDropdown";
import { debounce } from "lodash";
import CalendarDropdown from "../../common/dropdown/calendarDropdown";
import GuestDropdown from "../../common/dropdown/guestDropdown";
import SearchIconSVG from "../../aStyle/icons/searchIconSVG";
import ResetIconSVG from "@/app/aStyle/icons/resetIconSVG";
import { useRouter } from "next/navigation";
import { useSearch } from "@/app/contexts/SearchContext";
import countries from "@/app/db/Countries";

const SearchBar = ({ loaded, destMenuRef, destMenuRef2, calendRef, guestRef, dropdowns, toggleDropdowns }) => {
  const searchRef = useRef(null);
  const router = useRouter();
  const [searchedDestination, setSearchedDestination] = useState([]);

  const {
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
    setSearchQuery,
    handleReset,
  } = useSearch();

  const allCountries = [...countries];

  const applyFilters = () => {
    let filteredCountries = allCountries;

    if (destination) {
      filteredCountries = filteredCountries.filter(countries => countries.country.toLowerCase().includes(destination.toLowerCase()));
    }
    destination ? setSearchedDestination(filteredCountries) : setSearchedDestination([]);
  };

  const debouncedHandleSearch = debounce(value => {
    setDestination(value);
    if (value) {
      toggleDropdowns("destination2");
    } else {
      toggleDropdowns("destination");
    }
  }, 50);

  const handleSearch = e => {
    const value = e.target.value;
    debouncedHandleSearch(value);
  };

  const handleGuests = () => {
    const guests = [];
    if (adults || guestChildren || pets) {
      if (adults === 1) {
        guests.push(`${adults} adult`);
      }
      if (adults > 1) {
        guests.push(`${adults} adults`);
      }
      if (guestChildren === 1) {
        guests.push(`${guestChildren} child`);
      }
      if (guestChildren > 1) {
        guests.push(`${guestChildren} children`);
      }
      if (pets === 1) {
        guests.push(`${pets} pet`);
      }
      if (pets > 1) {
        guests.push(`${pets} pets`);
      }
    }
    return guests;
  };

  const handleSearchButton = () => {
    if (destination && startDate && endDate && (adults || guestChildren || pets)) {
      setSearchQuery([destination, startDate, endDate, adults, guestChildren, pets]);
    } else {
      setSearchQuery(null);
    }
  };

  const resetButton = () => {
    if (destination || startDate || endDate || adults || guestChildren || pets) {
      return true;
    }
  };

  useEffect(() => {
    applyFilters();
  }, [destination]);

  return (
    <div className="search-bar">
      <button
        style={{ visibility: "hidden" }}
        className={`reset-icon ${resetButton() ? "show" : ""}`}
        onClick={() => {
          handleReset();
        }}
      >
        <ResetIconSVG />
      </button>
      <input
        ref={searchRef}
        placeholder="Destination"
        onClick={() => {
          toggleDropdowns("destination");
        }}
        onChange={e => {
          handleSearch(e);
        }}
        value={destination}
      />
      <input
        placeholder="Date"
        onClick={() => toggleDropdowns("calendar")}
        defaultValue={startDate ? `${startDate} - ${endDate}` : ""}
        className="calendar-input"
        readOnly
      />
      <input
        placeholder="Guests"
        onClick={() => toggleDropdowns("guests")}
        defaultValue={handleGuests()}
        className="guests-input"
        readOnly
      />
      <button
        className="search-icon"
        onClick={() => {
          router.push("/");
          handleSearchButton();
        }}
      >
        <SearchIconSVG />
      </button>
      {loaded && (
        <DestinationDropdown
          destMenuRef={destMenuRef}
          destMenuRef2={destMenuRef2}
          destination={destination}
          setDestination={setDestination}
          searchedDestination={searchedDestination}
          dropdowns={dropdowns}
          toggleDropdowns={toggleDropdowns}
        />
      )}
      {loaded && (
        <CalendarDropdown
          calendRef={calendRef}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          selectedRange={selectedRange}
          setSelectedRange={setSelectedRange}
          dropdowns={dropdowns}
          toggleDropdowns={toggleDropdowns}
        />
      )}

      {loaded && (
        <GuestDropdown
          guestRef={guestRef}
          adults={adults}
          setAdults={setAdults}
          guestChildren={guestChildren}
          setGuestChildren={setGuestChildren}
          pets={pets}
          setPets={setPets}
          dropdowns={dropdowns}
          toggleDropdowns={toggleDropdowns}
        />
      )}
    </div>
  );
};

export default SearchBar;
