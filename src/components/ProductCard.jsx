
function ProductCard({
  id,
  name,
  price,
  category,
  image,
  onAddToCart
}) {
  const product = { id, name, price, category, image };

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={image} alt={name} />

        <button
          className="quick-add"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>

      <p className="product-category">{category}</p>
      <h3>{name}</h3>
      <p className="product-price">
        ${price.toFixed(2)}
      </p>
    </article>
  );
}

export default ProductCard;
