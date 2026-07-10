const ProductCard = ({
  product,
  addToCart,
  setSelectedProduct,
}) => {

  return (

   <div className="product-card">

  <span className="category-badge">
    {product.category}
  </span>

  <img
  src={product.image}
  alt={product.name}
  className="product-image"
  onClick={() => setSelectedProduct(product)}
/>

  <h2>{product.name}</h2>

  <p>⭐ {product.rating}</p>

  <h3>₹ {product.price}</h3>

  <p>✅ In Stock</p>

  <button onClick={() => addToCart(product)}>
    Add To Cart
  </button>
  <button
  className="details-btn"
  onClick={() => setSelectedProduct(product)}
>
  View Details
</button>

</div>

  );

};

export default ProductCard;