export const dynamic = "force-dynamic";
export const GetReservedDates = async accomodationId => {
  try {
    const resReservedDatesExists = await fetch(`/api/content/reservedDatesShow`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        accomodationId,
      }),
    });

    if (!resReservedDatesExists.ok) {
      throw new Error(`Failed to fetch accommodation data: ${resReservedDatesExists.status}`);
    }

    const data = await resReservedDatesExists.json();

    return data.reservedDates || [];
  } catch (error) {
    console.error("Error fetching Accommodation data:", error);
    return [];
  }
};
