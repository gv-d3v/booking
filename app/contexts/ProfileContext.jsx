"use client";
import { useSession } from "next-auth/react";
import React, { createContext, useContext, useState } from "react";

const ProfileContext = createContext();

export function useProfile() {
  return useContext(ProfileContext);
}

export function ProfileProvider({ children }) {
  const { data: session } = useSession();
  const currentUser = session?.user;
  const currentUserId = currentUser?.userId;
  const username = currentUser?.username;
  const [activeTab, setActiveTab] = useState(1);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <ProfileContext.Provider
      value={{
        session,
        currentUser,
        currentUserId,
        username,
        activeTab,
        setActiveTab,
        showLogin,
        setShowLogin,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}
