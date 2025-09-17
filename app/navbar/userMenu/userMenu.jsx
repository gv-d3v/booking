"use client";
import React, { useState } from "react";
import { useProfile } from "@/app/contexts/ProfileContext";
import UserMenuDropdown from "@/app/common/dropdown/userMenuDropdown";
import Login from "@/app/components/modals/login";
import Register from "@/app/components/modals/register";

export default function UserMenu({ loaded, dropdowns }) {
  const { session, showLogin, setShowLogin } = useProfile();
  const [showRegister, setShowRegister] = useState(false);
  const handleLogInButton = e => {
    e?.preventDefault();
    setShowRegister(false);
    setShowLogin(true);
  };

  const handleSignUpButton = e => {
    e?.preventDefault();
    setShowLogin(false);
    setShowRegister(true);
  };
  return (
    <>
      {loaded && (
        <UserMenuDropdown
          handleLogInButton={handleLogInButton}
          handleSignUpButton={handleSignUpButton}
          session={session}
          dropdowns={dropdowns}
        />
      )}

      {loaded && (
        <Login
          showLogin={showLogin}
          setShowLogin={setShowLogin}
          handleSignUpButton={handleSignUpButton}
        />
      )}
      {loaded && (
        <Register
          showRegister={showRegister}
          setShowRegister={setShowRegister}
          handleLogInButton={handleLogInButton}
        />
      )}
    </>
  );
}
