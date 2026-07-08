import { useState } from "react";
import { products } from "./data/products";

import Header from "./Header";
import ProductList from "./ProductList";
import Cart from "./Cart";
import SearchBar from "./SearchBar";
import ProductModal from "./ProductModal";
import "./styles/Shopping.css";
//states
const ShoppingCart = () => {

  const [cart, setCart] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [message, setMessage] = useState("");
const [checkoutMessage, setCheckoutMessage] = useState("");
const [selectedProduct, setSelectedProduct] = useState(null);  



  // Add To Cart

  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {

  const updatedCart = cart.map((item) =>
    item.id === product.id
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );

  setCart(updatedCart);

} else {

  setCart([
    ...cart,
    {
      ...product,
      quantity: 1,
    },
  ]);

}

setMessage(`${product.name} added to cart`);

setTimeout(() => {
  setMessage("");
}, 2000);
};   // addToCart ends here


// Increase Quantity

const increaseQuantity = (id) => {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updatedCart);

  };

 
  // Decrease Quantity
  
 const decreaseQuantity = (id) => {

const item = cart.find(item=>item.id===id);

if(item.quantity===1){

removeItem(id);

return;

}


const updatedCart=cart.map(item=>

item.id===id
?{...item,quantity:item.quantity-1}
:item

);

setCart(updatedCart);

}
  
const filteredProducts = products.filter((product) =>
  product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  product.category.toLowerCase().includes(searchTerm.toLowerCase())
);
const removeItem = (id) => {

  const updatedCart = cart.filter(
    (item) => item.id !== id
  );

  setCart(updatedCart);

};

//handlecheckout
const handleCheckout = () => {

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  setCheckoutMessage(" Order placed successfully!");

  setCart([]);

  setTimeout(() => {
    setCheckoutMessage("");
  }, 3000);

};
  return (

  <div className="shopping-container">

    <Header cart={cart} />
    {checkoutMessage && (
  <div className="checkout-message">
    {checkoutMessage}
  </div>
)}
{message && (
  <div className="toast-message">
    {message}
  </div>
)}
    <h1 className="shopping-title">
      Shopping Cart System
    </h1>

    <SearchBar
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
    />

    <div className="shopping-layout">

      <ProductList
  products={filteredProducts}
  addToCart={addToCart}
  setSelectedProduct={setSelectedProduct}
/>

      <Cart
  cart={cart}
  increaseQuantity={increaseQuantity}
  decreaseQuantity={decreaseQuantity}
  removeItem={removeItem}
  handleCheckout={handleCheckout}
/>
      <ProductModal
  product={selectedProduct}
  setSelectedProduct={setSelectedProduct}
  addToCart={addToCart}
/>


    </div>

    </div>

);

};

export default ShoppingCart;