"use client";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import AccommCard from "./AccommCard";
import Loading from "../loading";
import { useSearch } from "../contexts/SearchContext";
import { useFilter } from "../contexts/FilterContext";
import NoAccommFound from "./NoAccommFound";
import FilterModal from "./modals/filterModal";

const PAGE_LIMIT = 12;

export default function HomeContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [accommodations, setAccommodations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  const currentPage = Number(searchParams.get("page")) || 1;

  const { searchQuery, handleReset, selectedRange } = useSearch();
  const { filterModalState, setFilterModalState, amenities, setAmenities, minPrice, setMinPrice, maxPrice, setMaxPrice } = useFilter();

  const fetchData = useCallback(async (pageToFetch, currentFilters) => {
    setIsLoading(true);
    setError(null);
    try {
      const { GetAccommodations } = await import("@/app/calls/GetAccommodations");
      const { accommodation, total } = await GetAccommodations(pageToFetch, PAGE_LIMIT, currentFilters);

      setAccommodations(accommodation);
      setTotalPages(Math.ceil(total / PAGE_LIMIT));
    } catch (err) {
      console.error("Failed to fetch accommodations:", err);
      setError("Could not load accommodations. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();

    if (searchQuery && searchQuery[0]) params.set("destination", searchQuery[0]);
    if (searchQuery && searchQuery[3]) params.set("adults", searchQuery[3]);
    if (searchQuery && searchQuery[4]) params.set("children", searchQuery[4]);
    if (searchQuery && searchQuery[5]) params.set("pets", searchQuery[5]);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    amenities.forEach(amenity => params.append("amenities", amenity));
    if (selectedRange && selectedRange[0] && selectedRange[1]) {
      params.set("startDate", selectedRange[0].toISOString().split("T")[0]);
      params.set("endDate", selectedRange[1].toISOString().split("T")[0]);
    }

    const debounce = setTimeout(() => {
      router.push(`${pathname}?${params.toString()}`);
    }, 300);
    return () => clearTimeout(debounce);
  }, [searchQuery, amenities, minPrice, maxPrice, selectedRange, pathname, router]);

  useEffect(() => {
    const page = Number(searchParams.get("page")) || 1;
    const currentFilters = {
      destination: searchParams.get("destination"),
      adults: searchParams.get("adults"),
      children: searchParams.get("children"),
      pets: searchParams.get("pets"),
      minPrice: searchParams.get("minPrice"),
      maxPrice: searchParams.get("maxPrice"),
      amenities: searchParams.getAll("amenities"),
      startDate: searchParams.get("startDate"),
      endDate: searchParams.get("endDate"),
    };
    window.scrollTo(0, 0);
    fetchData(page, currentFilters);
  }, [searchParams, fetchData]);

  useEffect(() => {
    if (!isLoading) {
      const lastCardId = sessionStorage.getItem("lastClickedCardId");
      if (lastCardId) {
        const element = document.getElementById(lastCardId);
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 100);
        }
        sessionStorage.removeItem("lastClickedCardId");
      }
    }
  }, [isLoading]);

  const handlePageChange = newPage => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", newPage.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleRemoveAmenity = amenityToRemove => {
    setAmenities(prevAmenities => prevAmenities.filter(item => item !== amenityToRemove));
  };

  const accommodationsToDisplay = useMemo(() => accommodations, [accommodations]);

  return (
    <>
      {minPrice || maxPrice || amenities.length > 0 ? (
        <div className="filters-bar">
          <div className="filters-balloon mobile-show">
            <span onClick={() => setFilterModalState(true)}>Filters </span>
            <button
              onClick={() => {
                setAmenities([]);
                setMaxPrice("");
                setMinPrice("");
              }}
            >
              X
            </button>
          </div>
          <div className="filters-balloon clear mobile-hide">
            <span
              onClick={() => {
                setAmenities([]);
                setMaxPrice("");
                setMinPrice("");
              }}
            >
              Clear filters
            </span>
          </div>
          {minPrice && (
            <div className="filters-balloon mobile-hide">
              <span onClick={() => setFilterModalState(true)}>Min price: {minPrice}</span>
              <button onClick={() => setMinPrice("")}>X</button>
            </div>
          )}
          {maxPrice && (
            <div className="filters-balloon mobile-hide">
              <span onClick={() => setFilterModalState(true)}>Max price: {maxPrice}</span>
              <button onClick={() => setMaxPrice("")}>X</button>
            </div>
          )}
          {amenities?.map((amenitie, index) => (
            <div
              className="filters-balloon mobile-hide"
              key={index}
            >
              <span onClick={() => setFilterModalState(true)}>{amenitie}</span>
              <button onClick={() => handleRemoveAmenity(amenitie)}>X</button>
            </div>
          ))}
        </div>
      ) : null}

      <div className={`home-container ${minPrice || maxPrice || amenities.length > 0 ? "move" : ""}`}>
        {error && <div className="error-message">{error}</div>}
        {isLoading ? (
          <Loading />
        ) : (
          <>
            {accommodationsToDisplay.length > 0 ? (
              accommodationsToDisplay.map(accomm => (
                <AccommCard
                  accomm={accomm}
                  key={accomm._id}
                />
              ))
            ) : (
              <NoAccommFound handleReset={handleReset} />
            )}
          </>
        )}
      </div>

      {!isLoading && totalPages > 1 && (
        <div className="pagination-controls">
          <div className="pagination-buttons">
            <button
              className="prev-button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span className="pagination-info">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="next-button"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {filterModalState && (
        <FilterModal
          setFilterModalState={setFilterModalState}
          amenities={amenities}
          setAmenities={setAmenities}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
        />
      )}
    </>
  );
}
