import Loading2 from "@/app/loading2";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import ReservationDetailModal from "../modals/ReservationDetailModal";
import { disableScroll, enableScroll } from "@/app/tools/modalOverflow";

export default function ProfileAccommodations({ reservations, accommodations, loading, error, onReservationUpdate, onReservationCancel }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState(null);

  const accommodationMap = useMemo(() => {
    if (!accommodations) return new Map();
    return accommodations.reduce((map, accomm) => {
      map.set(String(accomm.accommId), accomm);
      return map;
    }, new Map());
  }, [accommodations]);

  const handleViewClick = reservation => {
    setSelectedReservation(reservation);
    setIsModalOpen(true);
    disableScroll();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedReservation(null);
    enableScroll();
  };

  const dateFormat = date => {
    return new Date(date).toLocaleDateString();
  };

  return (
    <>
      <div className="profile-content">
        <span className="profile-content-header">Reservations</span>
        {error && <div className="error-message">{error}</div>}
        {loading ? (
          <Loading2 />
        ) : reservations && reservations.length > 0 ? (
          <div className="reservations-list">
            <ul>
              {reservations.map(reservation => {
                const matchingAccomm = accommodationMap.get(String(reservation.accomodationId));

                return (
                  matchingAccomm && (
                    <li key={reservation._id}>
                      <div className="reservation">
                        <Image
                          src={matchingAccomm.images[0].downloadURL}
                          width={150}
                          height={150}
                          alt={matchingAccomm.name}
                        />
                        <span className="reservation-name">{matchingAccomm.name}</span>
                        <span className="mobile-hide">
                          {dateFormat(reservation.date[0])} - {dateFormat(reservation.date[1])}
                        </span>
                        <button onClick={() => handleViewClick(reservation)}>View</button>
                      </div>
                    </li>
                  )
                );
              })}
            </ul>
          </div>
        ) : (
          <div className="empty-state-message">
            <p>{`You haven't made any reservations yet.`}</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <ReservationDetailModal
          reservation={selectedReservation}
          accommodation={accommodationMap.get(String(selectedReservation.accomodationId))}
          onClose={closeModal}
          onUpdate={onReservationUpdate}
          onCancel={onReservationCancel}
        />
      )}
    </>
  );
}
