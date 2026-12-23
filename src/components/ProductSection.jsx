
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Classic Headphones",
    price: 80,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 2,
    name: "Minimal Watch",
    price: 120,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 3,
    name: "Everyday Bag",
    price: 65,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"
  },
  {
    id: 4,
    name: "Modern Sneakers",
    price: 95,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  }
];

function ProductSection({
  onAddToCart,
  search,
  selectedCategory
}) {
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="products section" id="products">
      <div className="section-heading">
        <p className="eyebrow">OUR SELECTION</p>
        <h2>Featured Products</h2>
        <p>Explore our handpicked collection.</p>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <p className="no-products">
            No products found.
          </p>
        )}
      </div>
    </section>
  );
}

export default ProductSection;
