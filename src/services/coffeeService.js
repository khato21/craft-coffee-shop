import apiClient from "../api/apiClient";

const COFFEES_URL = "/api/v1/resource/coffees";

export const getCoffees = () => {
  return apiClient(COFFEES_URL, { method: "GET" });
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
