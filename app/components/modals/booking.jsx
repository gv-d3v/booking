"use client";
import CalendarDropdown from "@/app/common/dropdown/calendarDropdown";
import { useProfile } from "@/app/contexts/ProfileContext";
import { enableScroll } from "@/app/tools/modalOverflow";
import Image from "next/image";
import React, { useEffect, useState, useMemo, useRef } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Booking({ setShowBooking, accomodationId }) {
  const { currentUser } = useProfile();
  const calendRef = useRef(null);

  const reservationId = useMemo(() => uuidv4(), []);
  const userId = currentUser?.userId;

  const [fullName, setFullName] = useState(currentUser?.username || "");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedRange, setSelectedRange] = useState([]);
  const [reservedDates, setReservedDates] = useState(null);
  const [note, setNote] = useState("");
  const [paymentType, setPaymentType] = useState("");

  const [dropdowns, setDropdowns] = useState({ calendar: false });

  const toggleDropdowns = key => {
    setDropdowns(prev => {
      const reset = Object.keys(prev).reduce((acc, k) => ({ ...acc, [k]: false }), {});
      return { ...reset, [key]: !prev[key] };
    });
  };

  const fetchData = async () => {
    const { GetReservedDates } = await import("@/app/calls/GetReservedDates");
    const data = await GetReservedDates(accomodationId);
    setReservedDates(data);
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

  useEffect(() => {
    fetchData();
  }, [accomodationId]);

  useEffect(() => {}, []);

  const handleClose = () => {
    setShowBooking(false);
    setStartDate("");
    setEndDate("");
    setSelectedRange([]);
    enableScroll();
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await fetch("/api/users/accommBooking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reservationId,
          userId,
          accomodationId,
          fullName,
          email,
          phoneNumber,
          date: selectedRange,
          note,
          paymentType,
        }),
      });

      if (res.ok) {
        e.target.reset();
        setSelectedRange([]);
        setShowBooking(false);
        enableScroll();
      } else {
        console.error("Booking failed!");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
    <div className="cancel-background"></div>
      <div className="modal-container booking show">
        <button
          className="exit-button"
          onClick={handleClose}
        >
          X
        </button>
        <h2 className="reservation-h2">Reservation</h2>

        <form
          className="reservation-container"
          onSubmit={handleSubmit}
        >
          <div className="reservation-row">
            <div className="input-name">
              <span>Full name:</span>
            </div>
            <input
              type="text"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
            />
          </div>

          <div className="reservation-row">
            <div className="input-name">
              <span>Email:</span>
            </div>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="reservation-row">
            <div className="input-name">
              <span>Phone number:</span>
            </div>
            <input
              type="tel"
              value={phoneNumber}
              onChange={e => setPhoneNumber(e.target.value)}
            />
          </div>

          <div
            className="reservation-row"
            ref={calendRef}
          >
            <div className="input-name">
              <span>Date:</span>
            </div>
            <input
              type="text"
              readOnly
              value={startDate && endDate ? `${startDate} - ${endDate}` : ""}
              onClick={() => {
                if (!reservedDates) fetchData();
                toggleDropdowns("calendar");
              }}
              style={{ cursor: "pointer" }}
            />
            {reservedDates && (
              <CalendarDropdown
                calendRef={calendRef}
                setStartDate={setStartDate}
                setEndDate={setEndDate}
                selectedRange={selectedRange}
                setSelectedRange={setSelectedRange}
                dropdowns={dropdowns}
                toggleDropdowns={toggleDropdowns}
                reservedDates={reservedDates}
                inModalCalendar="in-modal"
              />
            )}
          </div>

          <div className="reservation-row">
            <div className="input-name">
              <span>Note:</span>
            </div>
            <textarea
              maxLength={139}
              spellCheck="false"
              value={note}
              onChange={e => setNote(e.target.value)}
            />
          </div>

          <div className="reservation-row-spec">
            <div className="input-name payment-input">
              <span>Payment type:</span>
            </div>
            <div className="payment-options">
              <button
                className={`payment-option ${paymentType === "atLocation" ? "active" : ""}`}
                onClick={e => {
                  e.preventDefault();
                  setPaymentType("atLocation");
                }}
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
                className={`payment-option ${paymentType === "CreditCard" ? "active" : ""}`}
                onClick={e => {
                  e.preventDefault();
                  setPaymentType("CreditCard");
                }}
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

            <button className="reserve-button in-modal">Make a reservation</button>
          </div>
        </form>
      </div>
    </>
  );
}
