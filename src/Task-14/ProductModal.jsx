
import Modal from "../components/Modal";

const ProductModal = ({
  product,
  setSelectedProduct,
  addToCart,
}) => {

 

  if (!product) return null;

  return (
  <Modal
    isOpen={!!product}
    onClose={() => setSelectedProduct(null)}
  >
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

    <button
  onClick={() => {
    addToCart(product);
    setSelectedProduct(null);
  }}
>
  Add To Cart
</button>
  </Modal>
);
};

export default ProductModal;