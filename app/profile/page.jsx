"use client";
import Image from "next/image";
import ProfileAccommodations from "../components/profileComponents/ProfileAccommodations";
import ProfileMessages from "../components/profileComponents/ProfileMessages";
import ProfileSettings from "../components/profileComponents/ProfileSettings";
import { useProfile } from "../contexts/ProfileContext";
import { signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { GetReservations } from "@/app/calls/GetReservations";
import { GetAccommodationsByIds } from "@/app/calls/GetAccommodations";

export default function Profile() {
  const { username, activeTab, setActiveTab, currentUserId } = useProfile();

  const [reservations, setReservations] = useState([]);
  const [accommodations, setAccommodations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!currentUserId) {
      setLoading(false);
      return;
    }

    const fetchDataForUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const reservationsData = await GetReservations(currentUserId);
        setReservations(reservationsData);

        if (reservationsData && reservationsData.length > 0) {
          const accommodationIds = [...new Set(reservationsData.map(res => res.accomodationId))];
          const accommodationsData = await GetAccommodationsByIds(accommodationIds);
          setAccommodations(accommodationsData);
        } else {
          setAccommodations([]);
        }
      } catch (err) {
        console.error("Failed to fetch profile data:", err);
        setError("Could not load your data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchDataForUser();
  }, [currentUserId]);

  const handleReservationUpdate = updatedReservation => {
    setReservations(prevReservations =>
      prevReservations.map(res => (res.reservationId === updatedReservation.reservationId ? updatedReservation : res))
    );
  };

  const handleReservationCancel = canceledReservationId => {
    setReservations(prevReservations => prevReservations.filter(res => res.reservationId !== canceledReservationId));
  };

  return (
    <div className="profile-container">
      <div className="profile-side-bar mobile-hide">
        <div className="profile-info">
          <Image
            src={"/user.png"}
            width={100}
            height={100}
            alt="Profile Image"
          />
          <span>{username}</span>
        </div>
        <div className="profile-side-menu ">
          <ul>
            <li className={`${activeTab === 1 ? "active" : ""}`}>
              <button onClick={() => setActiveTab(1)}>Reservations</button>
            </li>
            <li className={`${activeTab === 2 ? "active" : ""}`}>
              <button onClick={() => setActiveTab(2)}>Messages</button>
            </li>
            <li className={`${activeTab === 3 ? "active" : ""}`}>
              <button onClick={() => setActiveTab(3)}>Settings</button>
            </li>
            <li>
              <button onClick={() => signOut()}>Sign Out</button>
            </li>
          </ul>
        </div>
      </div>
      {activeTab === 1 && (
        <ProfileAccommodations
          reservations={reservations}
          accommodations={accommodations}
          loading={loading}
          error={error}
          onReservationUpdate={handleReservationUpdate}
          onReservationCancel={handleReservationCancel}
        />
      )}
      {activeTab === 2 && <ProfileMessages />}
      {activeTab === 3 && <ProfileSettings />}
    </div>
  );
}
