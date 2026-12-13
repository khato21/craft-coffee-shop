import { createContext, useState } from "react";

import {
  getIngredients,
  getIngredientById,
} from "../services/ingredientService";

export const IngredientContext = createContext();

const IngredientProvider = ({ children }) => {
  const [ingredients, setIngredients] = useState([]);
  // true until the first request finishes, so the page never flashes "empty".
  const [loading, setLoading] = useState(true);

  const fetchIngredients = async () => {
    setLoading(true);

    try {
      const response = await getIngredients();

      setIngredients(response || []);
    } finally {
      setLoading(false);
    }
  };

  const fetchIngredientById = async (id) => {
    return await getIngredientById(id);
  };

  return (
    <IngredientContext.Provider
      value={{
        ingredients,
        loading,
        fetchIngredients,
        fetchIngredientById,
      }}
    >
      {children}
    </IngredientContext.Provider>
  );
};

export default IngredientProvider;
