import CoffeeCard from "../CoffeeCard/CoffeeCard";

import { CoffeeListContainer } from "./CoffeeList.styles";

const coffeeList = [
  {
    id: 1,
    title: "Brazilian Coffee",
    country: "Brazil",
    description:
      "Rich aroma with smooth chocolate notes and a balanced finish.",
  },
  {
    id: 2,
    title: "Colombian Coffee",
    country: "Colombia",
    description: "Sweet caramel flavor with bright acidity.",
  },
  {
    id: 3,
    title: "Ethiopian Coffee",
    country: "Ethiopia",
    description: "Floral aroma with fruity and citrus notes.",
  },
];

const CoffeeList = () => {
  return (
    <CoffeeListContainer>
      {coffeeList.map((coffee) => (
        <CoffeeCard
          key={coffee.id}
          title={coffee.title}
          country={coffee.country}
          description={coffee.description}
        />
      ))}
    </CoffeeListContainer>
  );
};

export default CoffeeList;
