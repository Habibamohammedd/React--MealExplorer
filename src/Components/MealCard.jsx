export default function MealCard({ meal, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h5>{meal.strMeal}</h5>
    </div>
  );
}
