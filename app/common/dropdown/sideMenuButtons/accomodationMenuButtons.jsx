import AmenitiesIconSVG from "@/app/aStyle/icons/amenitiesIconSVG";
import InfoIconSVG from "@/app/aStyle/icons/infoIconSVG";
import ReviewsIconSVG from "@/app/aStyle/icons/reviewsIconSVG";
import Link from "next/link";
import React from "react";

export default function AccomodationMenuButtons({ handleSideMenu }) {
  return (
    <>
      {" "}
      <Link href={"#info"}>
        {" "}
        <button
          className="side-menu-button"
          onClick={() => {
            handleSideMenu();
          }}
        >
          <InfoIconSVG />
          <span>Info</span>
        </button>
      </Link>
      <Link href={"#amenities"}>
        <button
          className="side-menu-button"
          onClick={() => {
            handleSideMenu();
          }}
        >
          <AmenitiesIconSVG />
          <span>Amenities</span>
        </button>
      </Link>
      <Link href={"#reviews"}>
        <button
          className="side-menu-button"
          onClick={() => {
            handleSideMenu();
          }}
        >
          <ReviewsIconSVG />
          <span>Reviews</span>
        </button>
      </Link>
    </>
  );
}
