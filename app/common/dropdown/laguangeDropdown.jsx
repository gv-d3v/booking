import Image from "next/image";
import React from "react";

const LaguangeDropdown = ({ dropdowns }) => {
  return (
    <div className={`dropdown-menu laguange ${dropdowns.lang ? "show" : ""}`}>
      <ul>
        <li
          className="cursor-pointer"
          onClick={() => {}}
        >
          <Image
            src="/english.png"
            alt="English laguange"
            className="laguange-icon"
            width={20}
            height={20}
          />
          <span>English</span>
        </li>
        <li className="cursor-pointer">
          {" "}
          <Image
            src="/serbian.png"
            alt="Serbian laguange"
            className="laguange-icon"
            width={20}
            height={20}
          />
          <span>Serbian</span>
        </li>
      </ul>
    </div>
  );
};

export default LaguangeDropdown;
