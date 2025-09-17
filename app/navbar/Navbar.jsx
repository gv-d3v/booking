"use client";

import React, { useEffect, useRef, useState } from "react";

import LaguangeDropdown from "../common/dropdown/laguangeDropdown";
import SearchBar from "./searchbar/SearchBar";
import Link from "next/link";
import Image from "next/image";
import UserMenu from "./userMenu/userMenu";
import SideMenu from "../common/dropdown/sideMenu";

const Navbar = () => {
  const calendRef = useRef(null);
  const guestRef = useRef(null);
  const navProfileRef = useRef(null);
  const langMenuRef = useRef(null);
  const destMenuRef = useRef(null);
  const destMenuRef2 = useRef(null);
  const sideMenuRef = useRef(null);
  const sideMenuPanelRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  const [dropdowns, setDropdowns] = useState({
    profile: false,
    lang: false,
    destination: false,
    destination2: false,
    calendar: false,
    guests: false,
    sideMenu: false,
  });

  const toggleDropdowns = key => {
    setDropdowns(prev => {
      const isOpen = prev[key];
      const reset = Object.keys(prev).reduce((acc, k) => ({ ...acc, [k]: false }), {});
      return { ...reset, [key]: !isOpen };
    });
  };

  const closeAllDropdowns = () => {
    setDropdowns(prev => {
      const allClosed = {};
      Object.keys(prev).forEach(k => {
        allClosed[k] = false;
      });
      return allClosed;
    });
  };

  const handleProfileShow = () => {
    toggleDropdowns("profile");
  };
  const handleLaguangeShow = () => {
    toggleDropdowns("lang");
  };
  const handleSideMenu = () => {
    toggleDropdowns("sideMenu");
  };

  const handleClickOutside = e => {
    const refs = [navProfileRef, langMenuRef, destMenuRef, destMenuRef2, calendRef, guestRef, sideMenuRef, sideMenuPanelRef];

    if (refs.every(ref => !ref.current?.contains(e.target))) {
      closeAllDropdowns();
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const searchProps = {
    loaded: loaded,
    destMenuRef: destMenuRef,
    destMenuRef2: destMenuRef2,
    calendRef: calendRef,
    guestRef: guestRef,
    dropdowns: dropdowns,
    toggleDropdowns: toggleDropdowns,
  };

  return (
    <nav className="navbar">
      <Link
        href="/"
        onClick={() => {
          sessionStorage.removeItem("lastClickedCardId");
        }}
      >
        <div className="nav-brand">
          <Image
            src="/logo.png"
            alt="BookinGo logo"
            className="navbar-logo"
            width={50}
            height={50}
          />
          <h1>BookinGo</h1>
        </div>
      </Link>

      <SearchBar {...searchProps} />

      <div
        className="navbar-laguange cursor-pointer"
        onClick={() => handleLaguangeShow()}
        ref={langMenuRef}
        id="laguange-menu"
      >
        <Image
          src="/english.png"
          alt="English laguange"
          className="laguange-icon"
          width={25}
          height={25}
        />
        <span>English</span>
      </div>
      {loaded && <LaguangeDropdown dropdowns={dropdowns} />}
      <div className="navbar-control">
        <div
          className="navbar-profile"
          ref={navProfileRef}
          onClick={() => {
            handleProfileShow();
          }}
        >
          <Image
            src="/profile.png"
            className="navbar-profile-icon"
            alt="Navbar profile icon"
            width={29}
            height={29}
          />
        </div>
        <div
          className="navbar-menu"
          ref={sideMenuRef}
          onClick={() => {
            handleSideMenu();
          }}
        >
          <Image
            src="/menu.png"
            className="navbar-menu-icon"
            alt="Navbar menu icon"
            width={24}
            height={24}
          />
        </div>
      </div>
      <UserMenu
        loaded={loaded}
        dropdowns={dropdowns}
        handleProfileShow={handleProfileShow}
        navProfileRef={navProfileRef}
      />

      {loaded && (
        <SideMenu
          dropdowns={dropdowns}
          ref={sideMenuPanelRef}
          handleSideMenu={handleSideMenu}
        />
      )}
    </nav>
  );
};

export default Navbar;
