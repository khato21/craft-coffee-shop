import apiClient from "../api/apiClient";

const INGREDIENTS_URL = "/api/v1/resource/ingredients";

export const getIngredients = () => {
  return apiClient(INGREDIENTS_URL, { method: "GET" });
};

export const getIngredientById = (id) => {
  return apiClient(`${INGREDIENTS_URL}/${id}`, { method: "GET" });
};
