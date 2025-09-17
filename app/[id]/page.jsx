"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import Loading from "@/app/loading";
import Slider from "@/app/common/slider/slider";
import Amenities from "@/app/components/Amenities";
import Reviews from "@/app/components/Reviews";
import Booking from "../components/modals/booking";
import { useProfile } from "../contexts/ProfileContext";
import { disableScroll } from "../tools/modalOverflow";

export default function AccommodationDetail() {
  const { id } = useParams();
  const [accomm, setAccomm] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBooking, setShowBooking] = useState(false);

  const { session, setShowLogin } = useProfile();

  useEffect(() => {
    const fetchAccommodation = async () => {
      try {
        const res = await fetch(`/api/content/accommShow/${id}`);
        if (!res.ok) {
          throw new Error("Accommodation not found");
        }
        const data = await res.json();
        setAccomm(data.accommodation);
      } catch (err) {
        setError("Could not load accommodation data.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchAccommodation();
    }
  }, [id]);

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!accomm) {
    return <div>Accommodation not found.</div>;
  }

  return (
    <div
      className="accomm-page"
      id="info"
    >
      <h2 className="accomm-page-h2">{accomm.name}</h2>
      <div className="section1">
        <div className="left-section">
          <Slider images={accomm.images} />
        </div>
        <div className="right-section">
          <div className="accomm-rating">
            <div className="stars">
              <img
                src="/star.png"
                alt="star-image"
              />
              <span className="stars-rating">4.3</span>
            </div>
            <div className="reviews">
              <img
                src="/review.png"
                alt="review-image"
              />
              <Link href="#reviews">
                <div className="review-span-div">
                  <span>20</span>
                  <span> reviews</span>
                </div>
              </Link>
            </div>
            <div className="price">
              <img
                src="/rupee.png"
                alt="coins-image"
              />
              <span>€</span>
              <span>{accomm.price}</span>
            </div>
          </div>
          <div className="destination">
            <img
              src="/destination.png"
              alt="destination-icon"
            />
            <span>
              {accomm.address}, {accomm.city}, {accomm.destination}
            </span>
          </div>
          <div className="placing">
            <div className="rooms">
              <img
                src="/room.png"
                alt="room image"
              />
              <span>{accomm.rooms} rooms</span>
            </div>
            <div className="guests">
              <img
                src="/guests.png"
                alt="guest image"
              />
              <span>{accomm.guests} guests</span>
            </div>
            <div className="children">
              <img
                src="/children.png"
                alt="children image"
              />
              <div className="children-span-div">
                {accomm.childrenAllowed ? (
                  <div>
                    <span>Children</span>
                    <span> allowed</span>
                  </div>
                ) : (
                  <div>
                    <span>Children</span>
                    <span> not allowed</span>
                  </div>
                )}
              </div>
            </div>
            <div className="pets">
              <img
                src="/pets.png"
                alt="pets image"
              />
              <div className="pets-span-div">
                {accomm.amenities.includes("Pets") ? (
                  <div>
                    <span>Pets</span>
                    <span> allowed</span>
                  </div>
                ) : (
                  <div>
                    <span>Pets</span>
                    <span> not allowed</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="description">
            <p>{accomm.description}</p>
          </div>
        </div>
      </div>
      <Amenities accomm={accomm} />
      <Reviews />
      {!showBooking && (
        <button
          className="reserve-button"
          onClick={() => {
            session ? (setShowBooking(true), disableScroll()) : setShowLogin(true);
          }}
        >
          Make a reservation
        </button>
      )}
      {showBooking && (
        <>
          {" "}
          <Booking
            setShowBooking={setShowBooking}
            accomodationId={id}
          />
        </>
      )}
    </div>
  );
}
