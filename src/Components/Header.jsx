export default function Header({
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <header id="search">
      <div className="search-header">
        <h1 className="title">Meal Explorer</h1>
      </div>
      <p className="par">Discover delicious recipes from around the world</p>

      <select
        id="selectFood"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        {categories.map((item) => (
          <option key={item.strCategory} value={item.strCategory}>
            {item.strCategory}
          </option>
        ))}
      </select>
    </header>
  );
}
