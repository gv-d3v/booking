export const dynamic = "force-dynamic";
export const GetReservations = async currentUserId => {
  try {
    const resReservationExists = await fetch(`/api/users/reservationsShow`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        currentUserId,
      }),
    });

    if (!resReservationExists.ok) {
      throw new Error(`Failed to fetch Reservation data: ${resReservationExists.status}`);
    }

    const data = await resReservationExists.json();

    return data.reservations || [];
  } catch (error) {
    console.error("Error fetching Reservation data:", error);
    return [];
  }
};
