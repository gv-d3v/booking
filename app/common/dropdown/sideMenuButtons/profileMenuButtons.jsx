import React from "react";
import SettingsIconSVG from "@/app/aStyle/icons/settingsIconSVG";
import ReservationsIconSVG from "@/app/aStyle/icons/reservationsIconSVG";
import ChatIconSVG from "@/app/aStyle/icons/chatIconSVG";
import { useProfile } from "@/app/contexts/ProfileContext";
import LogoutIconSVG from "@/app/aStyle/icons/logoutIconSVG";
import { signOut } from "next-auth/react";

const ProfileMenuButtons = ({ handleSideMenu }) => {
  const { setActiveTab } = useProfile();
  return (
    <>
      <button
        className="side-menu-button"
        onClick={() => {
          setActiveTab(1);
          handleSideMenu();
        }}
      >
        <ReservationsIconSVG />
        <span>Reservations</span>
      </button>
      <button
        className="side-menu-button"
        onClick={() => {
          setActiveTab(2);
          handleSideMenu();
        }}
      >
        <ChatIconSVG />
        <span>Messages</span>
      </button>
      <button
        className="side-menu-button"
        onClick={() => {
          setActiveTab(3);
          handleSideMenu();
        }}
      >
        <SettingsIconSVG />
        <span>Settings</span>
      </button>
      <button
        className="side-menu-button"
        onClick={() => {
          signOut();
          handleSideMenu();
        }}
      >
        <LogoutIconSVG />
        <span>Logout</span>
      </button>
    </>
  );
};

export default ProfileMenuButtons;
