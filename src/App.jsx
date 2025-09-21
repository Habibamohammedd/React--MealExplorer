import { useState, useEffect } from "react";
import Header from "./Components/Header";
import MealList from "./Components/MealList";
import MealDetails from "./Components/MealDetails";
import Overlay from "./Components/Overlay";
import "./index.css";

function App() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [meals, setMeals] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Fetch categories on load
  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.meals);
        if (data.meals.length > 0) {
          setSelectedCategory(data.meals[0].strCategory);
        }
      });
  }, []);

  // Fetch meals whenever category changes
  useEffect(() => {
    if (selectedCategory) {
      fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`
      )
        .then((res) => res.json())
        .then((data) => setMeals(data.meals));
    }
  }, [selectedCategory]);

  const handleMealClick = (idMeal) => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`)
      .then((res) => res.json())
      .then((data) => {
        setSelectedMeal(data.meals[0]);
        setShowDetails(true);
      });
  };

  const closeDetails = () => {
    setShowDetails(false);
    setSelectedMeal(null);
  };

  return (
    <>
      <Header
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <main className="content">
        <MealList meals={meals} onMealClick={handleMealClick} />
      </main>

      {showDetails && (
        <>
          <Overlay onClick={closeDetails} />
          <MealDetails meal={selectedMeal} onClose={closeDetails} />
        </>
      )}
    </>
  );
}

export default App;
