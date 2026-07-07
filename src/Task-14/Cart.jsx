import CartItem from "./CartItem";

const Cart = ({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  handleCheckout,
}) => {

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const totalItems = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <div className="cart-container">

      <h2>My Cart</h2>

      {cart.length === 0 ? (
       <div className="empty-cart">

    <h2>🛒</h2>

    <h3>Your Cart is Empty</h3>

    <p>
        Add products to start shopping.
    </p>

</div>
      ) : (
        <>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeItem={removeItem}
            />
          ))}

          <div className="cart-summary">

            <h3>Total Items : {totalItems}</h3>

            <h2>
              Grand Total : ₹ {totalPrice.toLocaleString()}
            </h2>

           <button
  className="checkout-btn"
  onClick={handleCheckout}
>
  Proceed To Checkout
</button>
          </div>
        </>
      )}

    </div>
  );
};

export default Cart;