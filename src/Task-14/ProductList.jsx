import ProductCard from "./ProductCard";

const ProductList = ({
  products,
  addToCart,
  setSelectedProduct,
}) => {
  return (
    <div className="product-grid">

      {products.map((product) => (

      <ProductCard
  key={product.id}
  product={product}
  addToCart={addToCart}
  setSelectedProduct={setSelectedProduct}
/>

      ))}

    </div>
  );
};

export default ProductList;