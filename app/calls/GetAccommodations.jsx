export const dynamic = "force-dynamic";

export const GetAccommodations = async (page, limit, filters = {}) => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    if (filters.destination) params.append("destination", filters.destination);
    if (filters.minPrice) params.append("minPrice", filters.minPrice);
    if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
    if (filters.adults) params.append("adults", filters.adults);
    if (filters.children) params.append("children", filters.children);
    filters.amenities?.forEach(amenity => params.append("amenities", amenity));

    const res = await fetch(`/api/content/accommShow?${params.toString()}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch accommodation data: ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching Accommodation data:", error);
    return { accommodation: [], total: 0 };
  }
};

export const GetAccommodationsByIds = async ids => {
  try {
    const res = await fetch(`/api/content/accommodationsByIds`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },

      body: JSON.stringify({ ids }),
    });

    if (!res.ok) {
      throw new Error("Failed to fetch accommodations by IDs");
    }

    const data = await res.json();
    return data.accommodation || [];
  } catch (error) {
    console.error("Error fetching accommodations by IDs:", error);
    return [];
  }
};

export const GetAllAccommodations = async () => {
  try {
    const resAccommodationExists = await fetch(`/api/content/allAccommShow`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!resAccommodationExists.ok) {
      throw new Error(`Failed to fetch accommodation data: ${resAccommodationExists.status}`);
    }

    const data = await resAccommodationExists.json();
    return data.accommodation || [];
  } catch (error) {
    console.error("Error fetching Accommodation data:", error);
    return [];
  }
};
