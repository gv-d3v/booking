import React from "react";
import { useFilter } from "@/app/contexts/FilterContext";
import FilterIconSVG from "../../../aStyle/icons/filterIconSVG";

const FilterMenuButton = ({handleSideMenu}) => {
  const { setFilterModalState } = useFilter();
  return (
    <button
      className="side-menu-button"
      onClick={() => {
        setFilterModalState(true);
        handleSideMenu()
      }}
    >
      <FilterIconSVG />
      <span>Filters</span>
    </button>
  );
};

export default FilterMenuButton;
