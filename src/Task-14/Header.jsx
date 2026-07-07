const Header = ({ cart }) => {
  return (
    <header className="shopping-header">

     <h2>
    🛒 Shopping Cart
</h2>

<span className="cart-count">
    {cart.length}
</span>
    </header>
  );
};

export default Header;