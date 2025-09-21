export default function MealDetails({ meal, onClose }) {
  if (!meal) return null; // prevent errors before data loads

  return (
    <section className="information">
      <h3>{meal.strMeal}</h3>
      <p>
        Category: {meal.strCategory} • Cuisine: {meal.strArea}
      </p>
      <img src={meal.strMealThumb} alt={meal.strMeal} />

      <h4>Ingredients:</h4>
      {Array.from({ length: 20 }).map((_, i) => {
        const ingredient = meal[`strIngredient${i + 1}`];
        const measure = meal[`strMeasure${i + 1}`];
        if (!ingredient || ingredient.trim() === "") return null;
        return (
          <p key={i}>
            {ingredient} - {measure}
          </p>
        );
      })}

      <p>{meal.strInstructions}</p>

      <button style={{ marginTop: "10px" }} onClick={onClose}>
        Close
      </button>
    </section>
  );
}
