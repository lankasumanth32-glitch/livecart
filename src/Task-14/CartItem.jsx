const CartItem = ({
  item,
 increaseQuantity,
  decreaseQuantity,
  removeItem,
}) => {
  return (
    <div className="cart-item">

      <img
        src={item.image}
        alt={item.name}
      />

      <div className="cart-info">

        <h4>{item.name}</h4>

        <p>₹ {item.price}</p>

        <div className="qty-controls">

          <button
            onClick={() => decreaseQuantity(item.id)}
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() => increaseQuantity(item.id)}
          >
            +
          </button>

        </div>

        <button
          className="remove-btn"
          onClick={() => removeItem(item.id)}
        >
          Remove
        </button>

      </div>

    </div>
  );
};

export default CartItem;