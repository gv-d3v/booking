"use client";
import React from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const CalendarDropdown = ({
  calendRef,
  setStartDate,
  setEndDate,
  selectedRange,
  setSelectedRange,
  reservedDates,
  inModalCalendar,
  dropdowns,
  toggleDropdowns,
}) => {
  const currentDate = new Date();

  const getDatesBetween = (startDate, endDate) => {
    const dates = [];
    let currentDate = new Date(startDate);

    while (currentDate <= endDate) {
      dates.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return dates;
  };

  const isDateDisabled = date => {
    const disabledDates = reservedDates.flatMap(el => getDatesBetween(new Date(el.start), new Date(el.end)));

    return disabledDates.some(disabledDate => {
      return (
        date.getFullYear() === disabledDate.getFullYear() && date.getMonth() === disabledDate.getMonth() && date.getDate() === disabledDate.getDate()
      );
    });
  };

  const handleDateChange = newDate => {
    setSelectedRange(newDate);
    setStartDate(
      newDate[0].toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    );
    setEndDate(
      newDate[1].toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    );
    if (newDate[1]) {
      toggleDropdowns("guests");
    }
  };

  return (
    <React.Fragment>
      <div
        className={`dropdown-menu destination calendar ${dropdowns.calendar ? "show" : ""} ${inModalCalendar ? inModalCalendar : ""}`}
        ref={calendRef}
      >
        <Calendar
          onChange={handleDateChange}
          selectRange={true}
          minDate={currentDate}
          value={selectedRange}
          tileDisabled={({ date }) => reservedDates && isDateDisabled(date)}
        />
      </div>
    </React.Fragment>
  );
};

export default CalendarDropdown;
