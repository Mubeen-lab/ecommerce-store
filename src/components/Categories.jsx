
const categories = [
  {
    name: "Electronics",
    image: "photo-1498049794561-7780e7231661"
  },
  {
    name: "Fashion",
    image: "photo-1441986300917-64674bd600d8"
  },
  {
    name: "Accessories",
    image: "photo-1526170375885-4d8ecf77b99f"
  },
  {
    name: "Footwear",
    image: "photo-1542291026-7eec264c27ff"
  }
];

function Categories({
  selectedCategory,
  onSelectCategory,
  onShowAll
}) {
  return (
    <section className="categories section" id="categories">

      <div className="section-heading">
        <p className="eyebrow">EXPLORE</p>
        <h2>Shop by Category</h2>
      </div>

      <div className="category-grid">
        {categories.map(category => (
          <button
            className={`category-card ${
              selectedCategory === category.name ? "active" : ""
            }`}
            key={category.name}
            onClick={() =>
              onSelectCategory(
                selectedCategory === category.name
                  ? "All"
                  : category.name
              )
            }
          >
            <img
              src={`https://images.unsplash.com/${category.image}?w=600`}
              alt={category.name}
            />

            <h3>{category.name}</h3>
          </button>
        ))}
      </div>

      <button
        className="all-categories"
        onClick={onShowAll}
      >
        View All Products
      </button>

    </section>
  );
}

export default Categories;
