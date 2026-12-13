import apiClient from "../api/apiClient";

// The course API returns a paginated object ({ data, metaData }) with 10 items
// per page by default. We ask for a large page and return the plain list.
const LIST_QUERY = "?pageSize=1000";

const toList = (response) =>
  Array.isArray(response) ? response : response?.data || [];

const COFFEES_URL = "/api/v1/resource/coffees";

export const getCoffees = async () => {
  const response = await apiClient(`${COFFEES_URL}${LIST_QUERY}`, {
    method: "GET",
  });

  return toList(response);
};

export const getCoffeeById = (id) => {
  return apiClient(`${COFFEES_URL}/${id}`, { method: "GET" });
};

export const createCoffee = (coffee) => {
  return apiClient(COFFEES_URL, {
    method: "POST",
    body: JSON.stringify({ data: [coffee] }),
  });
};

export const updateCoffee = (coffee) => {
  return apiClient(`${COFFEES_URL}/${coffee.id}`, {
    method: "PUT",
    body: JSON.stringify({
      data: {
        title: coffee.title,
        ingredients: coffee.ingredients,
        description: coffee.description,
        image: coffee.image,
        country: coffee.country,
        caffeine: coffee.caffeine,
      },
    }),
  });
};

export const deleteCoffee = (id) => {
  return apiClient(`${COFFEES_URL}/${id}`, { method: "DELETE" });
};
