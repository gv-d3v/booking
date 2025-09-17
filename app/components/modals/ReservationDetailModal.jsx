"use client";
import CalendarDropdown from "@/app/common/dropdown/calendarDropdown";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import AccommCard from "../AccommCard";
import { enableScroll } from "@/app/tools/modalOverflow";

export default function ReservationDetailModal({ reservation, accommodation, onClose, onUpdate, onCancel }) {
  const calendRef = useRef(null);

  const [isEditing, setIsEditing] = useState(false);

  const [fullName, setFullName] = useState(reservation.fullName || "");
  const [phoneNumber, setPhoneNumber] = useState(reservation.phoneNumber || "");
  const [email, setEmail] = useState(reservation.email || "");
  const [note, setNote] = useState(reservation.note || "");
  const [selectedRange, setSelectedRange] = useState(reservation.date);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reservedDates, setReservedDates] = useState(null);
  const [dropdowns, setDropdowns] = useState({ calendar: false });

  const dateFormat = dateStr => new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  useEffect(() => {
    if (reservation.date && reservation.date.length === 2) {
      setStartDate(dateFormat(reservation.date[0]));
      setEndDate(dateFormat(reservation.date[1]));
    }
  }, [reservation.date]);

  const fetchReservedDates = async () => {
    const { GetReservedDates } = await import("@/app/calls/GetReservedDates");
    const data = await GetReservedDates(accommodation.accommId);
    setReservedDates(data);
  };

  const toggleDropdowns = key => {
    setDropdowns(prev => {
      const reset = Object.keys(prev).reduce((acc, k) => ({ ...acc, [k]: false }), {});
      return { ...reset, [key]: !prev[key] };
    });
  };

  const handleSaveChanges = async e => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/reservations/${reservation.reservationId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: selectedRange, note }),
      });

      if (res.ok) {
        const { reservation: updatedReservation } = await res.json();
        onUpdate(updatedReservation);
        enableScroll();
        onClose();
      } else {
        const { message } = await res.json();
        alert(`Failed to save changes: ${message}`);
      }
    } catch (error) {
      console.error("Failed to save reservation:", error);
      alert("An error occurred while saving.");
    }
  };

  const handleCancelReservation = async e => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to cancel this reservation? This action cannot be undone.")) {
      try {
        const res = await fetch(`/api/reservations/${reservation.reservationId}`, {
          method: "DELETE",
        });
        if (res.ok) {
          onCancel(reservation.reservationId);
          enableScroll();
          onClose();
        } else {
          alert("Failed to cancel reservation.");
        }
      } catch (error) {
        console.error("Failed to cancel reservation:", error);
      }
    }
  };

  const handleClickOutside = event => {
    if (dropdowns.calendar && calendRef.current && !calendRef.current.contains(event.target)) {
      setDropdowns({ calendar: false });
    }
  };
  useEffect(() => {
    if (dropdowns.calendar) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdowns.calendar]);

  return (
    <>
      {" "}
      <div className="cancel-background"></div>
      <div className="modal-container booking show">
        <button
          className="exit-button"
          onClick={onClose}
        >
          X
        </button>
        <h2 className="reservation-h2">Your Reservation at {accommodation.name}</h2>
        <div className={`${!isEditing ? "modal-body" : "modal-body-edit"}`}>
          {" "}
          {!isEditing ? (
            <AccommCard
              accomm={accommodation}
              key={accommodation._id}
            />
          ) : null}
          <form
            id="booking-form"
            className={`reservation-container ${isEditing ? "" : "view"}`}
            onSubmit={handleSaveChanges}
          >
            <div className="reservation-row">
              <div className="input-name">
                <span>Full name:</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                />
              ) : (
                <span>{fullName}</span>
              )}
            </div>
            <div className="reservation-row">
              <div className="input-name">
                <span>Email:</span>
              </div>
              {isEditing ? (
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              ) : (
                <span>{email}</span>
              )}
            </div>
            <div className="reservation-row">
              <div className="input-name">
                <span>Phone number:</span>
              </div>
              {isEditing ? (
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={e => setPhoneNumber(e.target.value)}
                />
              ) : (
                <span>{phoneNumber}</span>
              )}
            </div>

            <div
              className="reservation-row"
              ref={calendRef}
            >
              <div className="input-name">
                <span>Date:</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  readOnly
                  value={startDate && endDate ? `${startDate} - ${endDate}` : ""}
                  onClick={() => {
                    if (isEditing) {
                      if (!reservedDates) fetchReservedDates();
                      toggleDropdowns("calendar");
                    }
                  }}
                  style={{ cursor: isEditing ? "pointer" : "default" }}
                />
              ) : (
                <span>{startDate && endDate ? `${startDate} - ${endDate}` : ""}</span>
              )}
              {isEditing && reservedDates && (
                <CalendarDropdown
                  calendRef={calendRef}
                  dropdowns={dropdowns}
                  setStartDate={setStartDate}
                  setEndDate={setEndDate}
                  selectedRange={selectedRange}
                  setSelectedRange={setSelectedRange}
                  reservedDates={reservedDates}
                  inModalCalendar="in-modal"
                  toggleDropdowns={toggleDropdowns}
                />
              )}
            </div>

            <div className="reservation-row">
              <div className="input-name">
                <span>Note:</span>
              </div>
              {isEditing ? (
                <textarea
                  maxLength={139}
                  spellCheck="false"
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  readOnly={!isEditing}
                />
              ) : (
                <span>{note}</span>
              )}
            </div>

            {!isEditing ? (
              <div className="reservation-row">
                <div className="input-name">
                  <span>Payment type:</span>
                </div>

                <span>{reservation.paymentType}</span>
              </div>
            ) : null}

            {isEditing ? (
              <div className="reservation-row-spec">
                <div className="input-name payment-input">
                  <span>Payment type:</span>
                </div>
                <div className="payment-options">
                  <button
                    className={`payment-option ${reservation.paymentType === "atLocation" ? "active" : ""}`}
                    disabled
                  >
                    <Image
                      src="/reception.png"
                      width={40}
                      height={40}
                      alt="Bell Image"
                    />
                    At location
                  </button>
                  <button
                    className={`payment-option ${reservation.paymentType === "CreditCard" ? "active" : ""}`}
                    disabled
                  >
                    <Image
                      src="/cc.png"
                      width={40}
                      height={40}
                      alt="Credit Card Image"
                    />
                    Credit card
                  </button>
                </div>
              </div>
            ) : null}
          </form>
          <div className="modal-actions">
            {isEditing ? (
              <button
                form="booking-form"
                className="reserve-button in-modal"
              >
                Save Changes
              </button>
            ) : (
              <button
                className="reserve-button in-modal"
                onClick={e => {
                  e.preventDefault();
                  setIsEditing(true);
                }}
              >
                Edit Reservation
              </button>
            )}
            <button
              className="reserve-button in-modal left"
              onClick={e => {
                handleCancelReservation(e);
              }}
            >
              Cancel Reservation
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
