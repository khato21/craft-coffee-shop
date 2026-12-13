import apiClient from "../api/apiClient";

// The course API returns a paginated object ({ data, metaData }) with 10 items
// per page by default. We ask for a large page and return the plain list.
const LIST_QUERY = "?pageSize=1000";

const toList = (response) =>
  Array.isArray(response) ? response : response?.data || [];

const INGREDIENTS_URL = "/api/v1/resource/ingredients";

export const getIngredients = async () => {
  const response = await apiClient(`${INGREDIENTS_URL}${LIST_QUERY}`, {
    method: "GET",
  });

  return toList(response);
};

export const getIngredientById = (id) => {
  return apiClient(`${INGREDIENTS_URL}/${id}`, { method: "GET" });
};
