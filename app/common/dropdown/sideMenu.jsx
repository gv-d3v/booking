import React, { forwardRef } from "react";
import { useParams, usePathname } from "next/navigation";
import FilterMenuButton from "./sideMenuButtons/filterMenuButton";
import ProfileMenuButtons from "./sideMenuButtons/profileMenuButtons";
import AccomodationMenuButtons from "./sideMenuButtons/accomodationMenuButtons";

const SideMenu = forwardRef(({ dropdowns,handleSideMenu }, ref) => {
  const path = usePathname();
  const { id } = useParams();

  return (
    <div
      ref={ref}
      className={`side-menu ${dropdowns.sideMenu ? "show" : ""}`}
    >
      <div className="menu-label">
        <span className="">Menu</span>
      </div>
      <ul>
        <li>{path === "/" ? <FilterMenuButton handleSideMenu={handleSideMenu}/> : null}</li>
        <li>{path === "/profile" ? <ProfileMenuButtons handleSideMenu={handleSideMenu}/> : null}</li>
        <li>{id ? <AccomodationMenuButtons handleSideMenu={handleSideMenu}/> : null}</li>
      </ul>
    </div>
  );
});

SideMenu.displayName = "SideMenu";

export default SideMenu;
