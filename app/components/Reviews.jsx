"use client";
import StarSVG from "../aStyle/icons/starSVG";

export default function Reviews() {
  const userReviews = [
    {
      id: 1,
      name: "Mike",
      stars: 4,
      comment:
        "Very good accommodation, a lots of light in the living room. Beaches are close as well as market. Free parking with video surveillance",
    },
    {
      id: 2,
      name: "Jill",
      stars: 5,
      comment: "Clean and spacious apartment, kitchen fully equipped. Balcony has a great view of the city. Wi-Fi stable for work.",
    },
    {
      id: 3,
      name: "Miquela",
      stars: 3,
      comment: "Quiet location with comfortable beds. Bus stop is nearby, making it easy to reach the center. Hosts were very responsive.",
    },
    {
      id: 4,
      name: "Radahn",
      stars: 2,
      comment: "Modern design inside, bathroom renovated recently. Supermarket and bakery just across the street. Air conditioning works well.",
    },
    {
      id: 5,
      name: "Goran",
      stars: 1,
      comment: "Good value for money, large terrace perfect for evenings. Beach is within walking distance. Parking space right in front.",
    },
    {
      id: 6,
      name: "Zoran",
      stars: 2,
      comment: "Well maintained place, plenty of storage in the rooms. Restaurants and cafes around the corner. Safe and calm neighborhood.",
    },
  ];
  return (
    <div
      id="reviews"
      className="section3"
    >
      <h1>Reviews</h1>
      <div className="usersReviews">
        {userReviews.map(({ id, name, stars, comment }) => (
          <div
            className="userReview"
            key={id}
          >
            <div className="userName">
              <span>{name}</span>
            </div>
            <div className="userStars">
              {Array.from({ length: stars }, (_, i) => (
                <StarSVG key={i} />
              ))}
            </div>
            <div className="userComment">
              <span>{comment}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
