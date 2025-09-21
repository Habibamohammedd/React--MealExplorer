import MealCard from "./MealCard";

export default function MealList({ meals, onMealClick }) {
  return (
    <>
      {meals.map((meal) => (
        <MealCard
          key={meal.idMeal}
          meal={meal}
          onClick={() => onMealClick(meal.idMeal)}
        />
      ))}
    </>
  );
}
