import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const ProductModal = ({
  product,
  setSelectedProduct,
  addToCart,
}) => {

  const { theme } = useContext(ThemeContext);

  if (!product) return null;

  return (
    <div className="modal-overlay">

      <div className={`modal ${theme}`}>

        <img
          src={product.image}
          alt={product.name}
          className="modal-image"
        />

        <h2>{product.name}</h2>

        <p>
          <strong>Category :</strong> {product.category}
        </p>

        <p>
          <strong>Price :</strong> ₹{product.price}
        </p>

        <p>
          <strong>Rating :</strong> ⭐ {product.rating}
        </p>

        <p>
          <strong>Status :</strong> In Stock
        </p>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add To Cart
        </button>

        <button onClick={() => setSelectedProduct(null)}>
          Close
        </button>

      </div>

    </div>
  );
};

export default ProductModal;