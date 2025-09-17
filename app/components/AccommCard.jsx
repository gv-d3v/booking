"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

export default function AccommCard({ accomm }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleCardClick = () => {
    sessionStorage.setItem("lastClickedCardId", accomm._id);
  };

  return (
    <Link
      href={`/${accomm.accommId}`}
      className="box-link"
      scroll={false}
    >
      <div
        className="box"
        id={accomm._id}
        onClick={handleCardClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          className={`${isHovered && "blur-custom"}`}
          src={accomm.images[0].downloadURL}
          alt={`${accomm.name} image`}
          fill
          style={{ objectFit: "cover" }}
        />
        <span className={`name ${isHovered && "blur-custom"}`}>{accomm.name}</span>
        <span className={`place ${isHovered && "blur-custom"}`}>
          {accomm.destination}, {accomm.city}
        </span>
        <button className={`view-button ${isHovered ? "show" : ""}`}>View</button>
      </div>
    </Link>
  );
}
